// Gera dist/tokens.css a partir dos tokens DTCG.
// - Core (primitivos e pisos de acessibilidade): uma vez, em :root.
// - Cada tema: um bloco [data-theme="id"] com os tokens semânticos e de componente.
//   Os aliases ficam como var(), para se ver no inspetor de onde vem cada valor.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { ROOT, listThemes, loadTheme, aliasOf, toCss, cssVar } from "./lib/tokens.mjs";

const line = (tokens, name) => {
  const t = tokens[name];
  const ref = aliasOf(t);
  return `  ${cssVar(name)}: ${ref ? `var(${cssVar(ref)})` : toCss(t.$type, t.$value)};`;
};

const themes = listThemes();
const defaultTheme = themes.find((t) => t.default) ?? themes[0];
let css = `/* Gerado por scripts/build-tokens.mjs — não editar à mão. Fonte: ficheiros .tokens.json em tokens/ (DTCG 2025.10). */\n\n`;

const { tokens: first, coreNames } = loadTheme(defaultTheme.file);
css += `:root {\n${[...coreNames].map((n) => line(first, n)).join("\n")}\n}\n\n`;

// O tema por defeito vem primeiro: os outros blocos [data-theme] têm a mesma especificidade que :root e têm de vir depois.
for (const theme of [defaultTheme, ...themes.filter((t) => t.id !== defaultTheme.id)]) {
  const { tokens, coreNames: core } = loadTheme(theme.file);
  const names = Object.keys(tokens).filter((n) => !core.has(n));
  const selector = theme.id === defaultTheme.id ? `:root,\n[data-theme="${theme.id}"]` : `[data-theme="${theme.id}"]`;
  css += `/* Tema: ${theme.name} — ${theme.description} */\n${selector} {\n  color-scheme: ${theme.colorScheme};\n${names.map((n) => line(tokens, n)).join("\n")}\n}\n\n`;
}

mkdirSync(join(ROOT, "dist"), { recursive: true });
writeFileSync(join(ROOT, "dist", "tokens.css"), css);
console.log(`✓ dist/tokens.css: ${themes.length} temas (${themes.map((t) => t.name).join(", ")}); por defeito: ${defaultTheme.name}.`);
