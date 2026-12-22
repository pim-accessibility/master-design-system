// Valida, em todos os temas, os pares de contraste e os pisos de acessibilidade de cada componente.
// Uso: node scripts/validate-contrast.mjs [--themes <pasta>] [--report <ficheiro.json>]
// Sai com código 1 se algum par obrigatório ou piso falhar.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { ROOT, THEMES_DIR, listThemes, loadTheme, resolve, contrast, truncate2, toPx } from "./lib/tokens.mjs";

const arg = (flag, fallback) => {
  const i = process.argv.indexOf(flag);
  return i > -1 ? process.argv[i + 1] : fallback;
};
const themesDir = arg("--themes", THEMES_DIR);
const reportFile = arg("--report", null);

const componentsDir = join(ROOT, "components");
const components = readdirSync(componentsDir).map((c) => ({ id: c, rules: JSON.parse(readFileSync(join(componentsDir, c, `${c}.a11y.json`), "utf8")) }));

const report = { temas: [] };
let failures = 0;
let warnings = 0;

for (const theme of listThemes(themesDir)) {
  const themeReport = { id: theme.id, nome: theme.name, componentes: {} };
  let tokens;
  try {
    ({ tokens } = loadTheme(theme.file));
  } catch (e) {
    console.error(`✗ ${theme.name}: ${e.message}`);
    failures++;
    report.temas.push({ ...themeReport, erro: e.message });
    continue;
  }
  for (const { id, rules } of components) {
    const rows = [];
    for (const p of rules.pairs) {
      const ratio = truncate2(contrast(resolve(tokens, p.fg), resolve(tokens, p.bg)));
      const passa = ratio >= p.min;
      rows.push({ ...p, fgHex: resolve(tokens, p.fg).hex, bgHex: resolve(tokens, p.bg).hex, ratio, passa });
      if (!passa && p.obrigatorio) failures++;
      if (!passa && !p.obrigatorio) warnings++;
      const mark = passa ? "✓" : p.obrigatorio ? "✗" : "!";
      console.log(`${mark} ${theme.name} · ${id} · ${p.par} (${p.estado}): ${ratio.toFixed(2)}:1 (mínimo ${p.min}:1, ${p.sc})`);
    }
    const floors = [];
    for (const f of rules.floors ?? []) {
      const value = toPx(resolve(tokens, f.token));
      const floor = toPx(resolve(tokens, f.atLeast));
      const passa = value >= floor;
      floors.push({ ...f, valorPx: value, pisoPx: floor, passa });
      if (!passa) failures++;
      console.log(`${passa ? "✓" : "✗"} ${theme.name} · ${id} · ${f.token} = ${value}px (piso ${f.atLeast} = ${floor}px, ${f.sc})`);
    }
    themeReport.componentes[id] = { pares: rows, pisos: floors };
  }
  report.temas.push(themeReport);
}

if (reportFile) {
  mkdirSync(dirname(reportFile), { recursive: true });
  writeFileSync(reportFile, JSON.stringify(report, null, 2) + "\n");
}
console.log(`\n${failures ? "✗" : "✓"} ${failures} falha(s) obrigatória(s), ${warnings} aviso(s).`);
process.exit(failures ? 1 : 0);
