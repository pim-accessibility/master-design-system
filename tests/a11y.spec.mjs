// Testes automáticos de acessibilidade da documentação e dos componentes.
// - axe-core (WCAG 2.0/2.1/2.2 A e AA) em cada página e em cada tema, a 1280 px e a 320 px;
// - 1.4.10 Reflow: sem deslocamento horizontal a 320 px;
// - 1.4.4 Texto a 200 %: o texto dos botões não fica cortado;
// - 1.4.12 Espaçamento do texto: o texto dos botões não fica cortado.
// O teste automático não substitui o teste manual com teclado e leitores de ecrã.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const REPO = ROOT;
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".woff2": "font/woff2", ".svg": "image/svg+xml" };

const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const body = await readFile(join(REPO, path));
    res.writeHead(200, { "content-type": TYPES[extname(path)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}/docs/`;

const pages = ["index.html", "componentes/botao.html"];
const TEXT_SPACING = "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}";
const clippedButtons = () =>
  [...document.querySelectorAll(".doc-preview .button")]
    .filter((b) => b.offsetParent && (b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1))
    .map((b) => b.textContent.trim() || b.getAttribute("aria-label"));

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const failures = [];

for (const file of pages) {
  for (const width of [1280, 320]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await context.newPage();
    await page.goto(base + file);
    if (file.startsWith("componentes/")) {
      // Guarda: se os tokens não carregarem, os outros testes passariam sem significado.
      const h = await page.$eval(".doc-preview .button", (b) => getComputedStyle(b).minHeight);
      if (h !== "48px") failures.push(`${file} · ${width}px: os tokens não foram aplicados (min-height do botão = ${h})`);
    }
    const themes = await page.$$eval('input[name="tema"]', (r) => r.map((i) => i.value));
    for (const theme of themes.length ? themes : [null]) {
      if (theme) {
        await page.check(`input[name="tema"][value="${theme}"]`);
        await page.waitForTimeout(500); // espera pelo fim da transição de cor (150 ms) antes de medir
      }
      const label = `${file} · ${width}px${theme ? ` · tema ${theme}` : ""}`;
      const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      for (const v of axe.violations) failures.push(`${label} · axe ${v.id}: ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`);
      console.log(`${axe.violations.length ? "✗" : "✓"} ${label} · axe: ${axe.violations.length} violação(ões)`);
    }
    if (width === 320) {
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (overflow > 0) failures.push(`${file} · 320px · 1.4.10: deslocamento horizontal de ${overflow}px`);
      console.log(`${overflow > 0 ? "✗" : "✓"} ${file} · 320px · reflow (excesso: ${overflow}px)`);
    }
    if (file.startsWith("componentes/")) {
      await page.addStyleTag({ content: "html{font-size:200%!important}" });
      const big = await page.evaluate(clippedButtons);
      if (big.length) failures.push(`${file} · ${width}px · 1.4.4: texto cortado em ${big.join(", ")}`);
      console.log(`${big.length ? "✗" : "✓"} ${file} · ${width}px · texto a 200 %`);
      await page.reload();
      await page.addStyleTag({ content: TEXT_SPACING });
      const spaced = await page.evaluate(clippedButtons);
      if (spaced.length) failures.push(`${file} · ${width}px · 1.4.12: texto cortado em ${spaced.join(", ")}`);
      console.log(`${spaced.length ? "✗" : "✓"} ${file} · ${width}px · espaçamento do texto`);
    }
    await context.close();
  }
}

await browser.close();
server.close();
if (failures.length) {
  console.error(`\n✗ ${failures.length} falha(s):\n- ${failures.join("\n- ")}`);
  process.exit(1);
}
console.log("\n✓ Sem falhas automáticas. Falta o teste manual (teclado, NVDA, VoiceOver).");
