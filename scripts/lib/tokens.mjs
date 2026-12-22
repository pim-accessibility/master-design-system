// Leitura e resolução de tokens no formato DTCG 2025.10, sem dependências.
// Usado pelo build do CSS, pelo validador de contraste e pelo gerador da documentação.
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const CORE_DIR = join(ROOT, "tokens", "core");
const COMPONENTS_DIR = join(ROOT, "tokens", "components");
export const THEMES_DIR = join(ROOT, "tokens", "themes");

const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));
const tokenFiles = (dir) =>
  readdirSync(dir).filter((f) => f.endsWith(".tokens.json")).sort().map((f) => join(dir, f));

const isToken = (node) => node && typeof node === "object" && "$value" in node;

/** Achata um ficheiro DTCG: { "a.b.c": { $type, $value, $description, source } }. Herda $type do grupo. */
export function flatten(tree, source, prefix = [], inheritedType) {
  const out = {};
  const groupType = tree.$type ?? inheritedType;
  for (const [key, node] of Object.entries(tree)) {
    if (key.startsWith("$")) continue;
    const path = [...prefix, key];
    if (isToken(node)) {
      const type = node.$type ?? groupType;
      if (!type) throw new Error(`Token sem $type: ${path.join(".")} (${source})`);
      out[path.join(".")] = { $type: type, $value: node.$value, $description: node.$description, source };
    } else if (node && typeof node === "object") {
      Object.assign(out, flatten(node, source, path, groupType));
    }
  }
  return out;
}

function merge(target, extra, label) {
  for (const [name, token] of Object.entries(extra)) {
    if (target[name]) throw new Error(`Token definido duas vezes: ${name} (${target[name].source} e ${label})`);
    target[name] = token;
  }
}

/** Lista de temas: [{ id, file, name, default, colorScheme, description }]. */
export function listThemes(themesDir = THEMES_DIR) {
  return tokenFiles(themesDir).map((file) => {
    const json = readJson(file);
    const meta = json.$extensions?.["pt.pim.ds"] ?? {};
    const id = file.split("/").pop().replace(".tokens.json", "");
    return { id, file, name: meta.name ?? id, default: !!meta.default, colorScheme: meta.colorScheme ?? "light", description: json.$description ?? "" };
  });
}

/** Junta Core + tema + componentes. Os temas não podem redefinir primitivos nem os pisos de acessibilidade. */
export function loadTheme(themeFile) {
  const core = {};
  for (const f of tokenFiles(CORE_DIR)) merge(core, flatten(readJson(f), f.split("/").pop()), f);
  const theme = flatten(readJson(themeFile), themeFile.split("/").pop());
  for (const name of Object.keys(theme)) {
    if (name.startsWith("a11y.")) throw new Error(`O tema ${themeFile.split("/").pop()} não pode redefinir o piso de acessibilidade ${name}`);
  }
  const all = { ...core };
  merge(all, theme, themeFile);
  for (const f of tokenFiles(COMPONENTS_DIR)) merge(all, flatten(readJson(f), f.split("/").pop()), f);
  return { tokens: all, coreNames: new Set(Object.keys(core)), themeNames: new Set(Object.keys(theme)) };
}

const ALIAS = /^\{([^}]+)\}$/;

/** Resolve aliases "{grupo.token}" até ao valor final. */
export function resolve(tokens, name, seen = []) {
  const token = tokens[name];
  if (!token) throw new Error(`Referência a um token que não existe: ${name}${seen.length ? ` (a partir de ${seen[0]})` : ""}`);
  if (seen.includes(name)) throw new Error(`Referência circular: ${[...seen, name].join(" → ")}`);
  const match = typeof token.$value === "string" && token.$value.match(ALIAS);
  return match ? resolve(tokens, match[1], [...seen, name]) : token.$value;
}

export const aliasOf = (token) => (typeof token.$value === "string" && token.$value.match(ALIAS)?.[1]) || null;

/** Converte um valor final em CSS. */
export function toCss(type, value) {
  switch (type) {
    case "color":
      return value.hex ?? `rgb(${value.components.map((c) => Math.round(c * 255)).join(" ")})`;
    case "dimension":
    case "duration":
      return `${value.value}${value.unit}`;
    case "fontFamily":
      return (Array.isArray(value) ? value : [value]).map((f) => (/\s/.test(f) ? `"${f}"` : f)).join(", ");
    case "fontWeight":
      return String(value);
    default:
      return String(value);
  }
}

export const cssVar = (name) => `--ds-${name.replace(/\./g, "-")}`;

/** Dimensão em px (rem = 16 px) para comparar com os pisos. */
export const toPx = (value) => (value.unit === "rem" ? value.value * 16 : value.value);

// Contraste WCAG 2.x: luminância relativa a partir de sRGB.
const channel = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const luminance = (color) => {
  const [r, g, b] = color.hex
    ? [1, 3, 5].map((i) => parseInt(color.hex.slice(i, i + 2), 16) / 255)
    : color.components;
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};
export function contrast(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
/** Rácio truncado a 2 casas: 4,499 fica 4,49 e não passa 4,5 (nunca se arredonda para cima). */
export const truncate2 = (x) => Math.floor(x * 100) / 100;
