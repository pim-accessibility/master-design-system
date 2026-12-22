// Testes automáticos de acessibilidade da documentação e dos exemplos de cada componente.
// - axe-core (WCAG 2.0/2.1/2.2 A e AA): páginas da documentação e cada exemplo em cada tema, a 1280 px e a 320 px;
// - 1.4.10 Reflow: sem deslocamento horizontal a 320 px;
// - 1.4.4 Texto a 200 % e 1.4.12 Espaçamento do texto: o texto dos botões não fica cortado.
// O teste automático não substitui o teste manual com teclado e leitores de ecrã.
import { createServer } from "node:http";
import { readFile, readdir } from "node:fs/promises";
import { join, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { listThemes, loadTheme, resolve } from "../scripts/lib/tokens.mjs";
import { pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const body = await readFile(join(ROOT, path));
    res.writeHead(200, { "content-type": TYPES[extname(path)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}/docs/`;

const themeList = listThemes();
const themes = themeList.map((t) => t.id);
// Cor de fundo esperada em cada tema: garante que o tema foi mesmo aplicado (e não só o tema por defeito).
const expectedPage = Object.fromEntries(themeList.map((t) => [t.id, resolve(loadTheme(t.file).tokens, "color.surface.page").hex]));
const toHex = (rgb) => "#" + rgb.match(/\d+/g).slice(0, 3).map((n) => Number(n).toString(16).padStart(2, "0")).join("");
const docPages = ["index.html"];
const examples = [];
// Seletor dos elementos com texto a verificar (1.4.4 e 1.4.12), por componente: campo «medir» da ficha.
const medir = {};
for (const c of await readdir(join(ROOT, "components"))) {
  const f = join(ROOT, "components", c, `${c}.doc.mjs`);
  try { const d = (await import(pathToFileURL(f))).default; medir[d.slug] = d.medir ?? "p"; } catch { /* sem ficha */ }
}
for (const c of await readdir(join(ROOT, "docs", "componentes"))) {
  for (const f of await readdir(join(ROOT, "docs", "componentes", c))) docPages.push(`componentes/${c}/${f}`);
  for (const f of await readdir(join(ROOT, "docs", "exemplos", c))) examples.push(`exemplos/${c}/${f}`);
}

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const TEXT_SPACING = "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}";
const clipped = (sel) =>
  [...document.querySelectorAll(sel)]
    .filter((b) => b.offsetParent && (b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1))
    .map((b) => b.textContent.trim() || b.getAttribute("aria-label"));

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const failures = [];
const check = (ok, label, detail = "") => {
  console.log(`${ok ? "✓" : "✗"} ${label}${detail ? ` ${detail}` : ""}`);
  if (!ok) failures.push(`${label} ${detail}`);
};

async function visit(url, width, fn) {
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await context.newPage();
  await page.goto(url);
  await page.waitForLoadState("load");
  await fn(page);
  await context.close();
}
const axe = async (page, label) => {
  const r = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  check(r.violations.length === 0, `${label} · axe`, r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`).join("; "));
};
const reflow = async (page, label) => {
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check(over <= 0, `${label} · reflow`, over > 0 ? `(excesso ${over}px)` : "");
};

for (const file of docPages) {
  for (const width of [1280, 320]) {
    await visit(base + file, width, async (page) => {
      await axe(page, `${file} · ${width}px`);
      const font = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
      check(!/^"?Times|serif$/.test(font) || font.includes("sans-serif"), `${file} · ${width}px · CSS da documentação carregado`, `(${font})`);
      if (width === 320) await reflow(page, `${file} · 320px`);
    });
  }
}

for (const file of examples) {
  for (const theme of themes) {
    for (const width of [1280, 320]) {
      const label = `${file} · ${theme} · ${width}px`;
      await visit(`${base}${file}?tema=${theme}`, width, async (page) => {
        const css = await page.evaluate(() => [...document.styleSheets].map((x) => { try { return x.cssRules.length; } catch { return 0; } }));
        check(css.length >= 3 && css.every((n) => n > 0), `${label} · CSS carregado`, `(${css.join(", ")} regras)`);
        const bg = toHex(await page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor));
        check(bg === expectedPage[theme], `${label} · tema aplicado`, bg === expectedPage[theme] ? "" : `(fundo ${bg}, esperado ${expectedPage[theme]})`);
        await axe(page, label);
        if (width === 320) await reflow(page, label);
        await page.addStyleTag({ content: "html{font-size:200%!important}" });
        const sel = medir[file.split("/")[1]];
        const big = await page.evaluate(clipped, sel);
        check(big.length === 0, `${label} · texto a 200 %`, big.join(", "));
        if (width === 320) await reflow(page, `${label} · texto a 200 %`);
        await page.reload();
        await page.addStyleTag({ content: TEXT_SPACING });
        const spaced = await page.evaluate(clipped, sel);
        check(spaced.length === 0, `${label} · espaçamento do texto`, spaced.join(", "));
      });
    }
  }
}

await browser.close();
server.close();
if (failures.length) {
  console.error(`\n✗ ${failures.length} falha(s):\n- ${failures.join("\n- ")}`);
  process.exit(1);
}
console.log(`\n✓ Sem falhas automáticas (${docPages.length} páginas, ${examples.length} exemplos × ${themes.length} temas). Falta o teste manual (teclado, NVDA, VoiceOver).`);
