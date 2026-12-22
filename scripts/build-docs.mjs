// Gera a documentação HTML a partir das fichas (components/*/*.doc.mjs), dos exemplos,
// dos tokens e do relatório de contraste (dist/contrast-report.json).
// O código mostrado em cada exemplo é o mesmo ficheiro que é renderizado: não há duas cópias.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { ROOT, listThemes, loadTheme, aliasOf, resolve, toCss } from "./lib/tokens.mjs";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const read = (...p) => readFileSync(join(ROOT, ...p), "utf8");

const reportPath = join(ROOT, "dist", "contrast-report.json");
if (!existsSync(reportPath)) throw new Error("Falta dist/contrast-report.json. Corra primeiro: npm run validate");
const report = JSON.parse(readFileSync(reportPath, "utf8"));
const themes = listThemes();
const defaultTheme = themes.find((t) => t.default) ?? themes[0];

const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
let tableCount = 0;
function table(caption, head, rows, { hideCaption = false } = {}) {
  const id = `tabela-${++tableCount}`;
  return `<div class="doc-table" role="region" tabindex="0" aria-labelledby="${id}">
<table>
<caption id="${id}"${hideCaption ? ' class="visually-hidden"' : ""}>${caption}</caption>
<thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead>
<tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join("")}</tr>`).join("\n")}</tbody>
</table>
</div>`;
}
function codeBlock(lang, title, source) {
  return `<div class="doc-code">
<div class="doc-code__bar"><span class="doc-code__lang">${lang}</span><button type="button" class="doc-copy">Copiar código<span class="visually-hidden">: ${esc(title)}</span></button></div>
<pre role="region" tabindex="0" aria-label="Código ${lang}: ${esc(title)}"><code>${esc(source.trimEnd())}</code></pre>
</div>`;
}
const themeRadios = () => `<fieldset class="doc-theme">
<legend>Tema dos exemplos</legend>
${themes.map((t) => `<label><input type="radio" name="tema" value="${t.id}"${t.id === defaultTheme.id ? " checked" : ""}> ${esc(t.name)}</label>`).join("\n")}
</fieldset>`;

function page({ title, depth, current, main, toc }) {
  const up = "../".repeat(depth);
  return `<!doctype html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · Master Design System</title>
<link rel="stylesheet" href="${up}../dist/tokens.css">
<link rel="stylesheet" href="${up}assets/docs.css">
<link rel="stylesheet" href="${up}../components/button/button.css">
<script type="module" src="${up}assets/docs.js"></script>
</head>
<body>
<a class="doc-skip" href="#conteudo">Saltar para o conteúdo</a>
<header class="doc-header">
<a class="doc-brand" href="${up}index.html"${current === "inicio" ? ' aria-current="page"' : ""}>Master Design System</a>
<nav aria-label="Componentes"><ul><li><a href="${up}componentes/botao.html"${current === "botao" ? ' aria-current="page"' : ""}>Botão</a></li></ul></nav>
</header>
<div class="doc-layout${toc ? "" : " doc-layout--single"}">
${toc ? `<nav class="doc-toc" aria-labelledby="toc-titulo"><h2 id="toc-titulo">Nesta página</h2><ol>${toc.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join("")}</ol></nav>` : ""}
<main id="conteudo" tabindex="-1">
${main}
</main>
</div>
<footer class="doc-footer"><p>Master Design System · WCAG 2.2 AA · Gerado a partir do repositório; não editar estas páginas à mão.</p></footer>
<p id="doc-anuncio" role="status" class="visually-hidden"></p>
</body>
</html>
`;
}

function componentPage(doc) {
  const sections = [];
  const toc = [];
  const section = (id, title, body) => {
    toc.push([id, title]);
    sections.push(`<section aria-labelledby="${id}">\n<h2 id="${id}">${title}</h2>\n${body}\n</section>`);
  };

  // Exemplos
  section("exemplos", "Exemplos", `${themeRadios()}
${doc.exemplos.map((ex) => {
  const html = read("components", doc.id, "examples", `${ex.id}.html`);
  return `<div class="doc-example">
<h3 id="ex-${ex.id}">${ex.titulo}</h3>
<p>${esc(ex.nota)}</p>
<div class="doc-preview" data-theme="${defaultTheme.id}" data-example="${ex.id}" role="group" aria-labelledby="ex-${ex.id}">
${html.trimEnd()}
</div>
${codeBlock("HTML", ex.titulo, html)}
</div>`;
}).join("\n")}
<p class="doc-note">Os exemplos são ilustrativos e sem marca: cores, tipografia e raios vêm dos tokens do tema escolhido.</p>`);

  section("proposito", "1. Propósito e quando usar", `${list(doc.proposito)}
<h3>Fazer e evitar</h3>
${table("Fazer e evitar", ["Fazer", "Evitar"], doc.fazerEvitar, { hideCaption: true })}`);

  section("anatomia", "2. Variantes, estados e tamanho", `<h3>Variantes</h3>
${table("Variantes do botão", ["Variante", "Classe", "Quando usar"], doc.variantes, { hideCaption: true })}
<p>${doc.variantesNota}</p>
<h3>Estados</h3>
${table("Estados do botão", ["Estado", "Como se obtém", "Aspeto"], doc.estados, { hideCaption: true })}
<h3>Tamanho</h3>
<p>${doc.tamanhos}</p>`);

  const css = read("components", doc.id, `${doc.id}.css`);
  const js = read("components", doc.id, `${doc.id}.js`);
  section("codigo", "3. Semântica e código", `<h3>3.1 Web: HTML, CSS e ARIA</h3>
${list(doc.codigoNotas)}
<h3>Estado de carga: quando usar cada atributo</h3>
${table("Estado de carga: quando usar cada atributo", ["Atributo", "Onde e quando", "Porquê (W3C)"], doc.carga, { hideCaption: true })}
${codeBlock("JavaScript", `${doc.id}.js`, js)}
<details class="doc-details"><summary>Ver o CSS completo (<code>${doc.id}.css</code>)</summary>
${codeBlock("CSS", `${doc.id}.css`, css)}
</details>
<h3>Como usar num projeto</h3>
${codeBlock("HTML", "ligar os ficheiros", `<link rel="stylesheet" href="master-design-system/dist/tokens.css">
<link rel="stylesheet" href="master-design-system/components/${doc.id}/${doc.id}.css">
<script type="module" src="master-design-system/components/${doc.id}/${doc.id}.js"></script>

<!-- Tema: por defeito ${defaultTheme.name}. Para outro tema: -->
<html data-theme="${themes.find((t) => !t.default)?.id ?? defaultTheme.id}">`)}
<h3>3.2 Apps (iOS, Android, Flutter)</h3>
<p>Fase 2. Os componentes das apps partem dos mesmos tokens, com comportamento nativo de cada plataforma.</p>`);

  section("interacao", "4. Interação", table("Teclado", ["Tecla ou gesto", "O que acontece"], doc.interacao, { hideCaption: true }));
  section("anuncio", "5. Anúncio esperado no leitor de ecrã", `<p>As formulações variam por leitor e versão: confirmar com gravações.</p>\n${list(doc.anuncio)}`);

  // Requisitos + contraste medido + tokens
  const contrastTables = report.temas.map((t) => {
    const c = t.componentes[doc.id];
    const rows = c.pares.map((p) => [
      `${esc(p.par)}<br><span class="doc-muted">${esc(p.estado)}</span>`,
      esc(p.sc),
      `${String(p.min).replace(".", ",")}:1`,
      `<span class="doc-swatch" style="background:${p.fgHex}"></span>${p.fgHex}<br><span class="doc-swatch" style="background:${p.bgHex}"></span>${p.bgHex}`,
      `<strong>${p.ratio.toFixed(2).replace(".", ",")}:1</strong>`,
      p.passa ? "✓ Passa" : p.obrigatorio ? "✗ Falha" : "! Aviso (informativo)",
    ]);
    const floors = c.pisos.map((f) => [`<code>${f.token}</code>`, esc(f.sc), `<code>${f.atLeast}</code> = ${f.pisoPx} px`, `${f.valorPx} px`, f.passa ? "✓ Passa" : "✗ Falha"]);
    return `<h4>Tema ${esc(t.nome)}</h4>
${table(`Contraste medido · tema ${esc(t.nome)}`, ["Par a medir", "Critério", "Mínimo", "Cores", "Rácio", "Resultado"], rows)}
${table(`Pisos de acessibilidade · tema ${esc(t.nome)}`, ["Token", "Critério", "Piso", "Valor", "Resultado"], floors)}`;
  }).join("\n");

  const loaded = themes.map((t) => ({ t, tokens: loadTheme(t.file).tokens }));
  const names = Object.keys(loaded[0].tokens).filter((n) => n.startsWith(`${doc.id}.`));
  const tokenRows = names.map((n) => {
    const tok = loaded[0].tokens[n];
    return [`<code>${n}</code>`, aliasOf(tok) ? `<code>${aliasOf(tok)}</code>` : "—", ...loaded.map(({ tokens }) => {
      const v = toCss(tokens[n].$type, resolve(tokens, n));
      return tokens[n].$type === "color" ? `<span class="doc-swatch" style="background:${v}"></span>${esc(v)}` : `<code>${esc(v)}</code>`;
    })];
  });

  section("design", "6. Requisitos de design", `<h3>Critérios WCAG 2.2 que se aplicam</h3>
${table("Critérios WCAG 2.2 que se aplicam", ["Critério", "Nível", "O que exige neste componente", "Como verificar"], doc.wcag, { hideCaption: true })}
<h3>Validação de cor (medida automaticamente)</h3>
<p>Medido em cada build a partir dos tokens, em todos os temas. O rácio é truncado, nunca arredondado para cima: 4,49:1 não passa. Se um par obrigatório falhar, o build falha e o tema não é publicado. O texto de um botão desativado está isento do 1.4.3, mas o DS mantém-no legível.</p>
${contrastTables}
<h3>Tokens usados</h3>
${table("Tokens do componente por tema", ["Token", "Referência", ...themes.map((t) => esc(t.name))], tokenRows)}`);

  section("responsivo", "7. Comportamento responsivo", list(doc.responsivo));
  section("handoff", "8. Handoff (Figma)", list(doc.handoff));
  section("testar", "9. Como testar", table("Como testar", ["Teste", "Como", "Tipo", "Resultado"], doc.testes.map(([t, como, tipo]) => [t, tipo === "auto" ? `<code>${esc(como)}</code>` : esc(como), tipo === "auto" ? "Automático (CI)" : "Manual", tipo === "auto" ? "Verificado em cada build" : "Por testar"]), { hideCaption: true }));
  section("resumo", "10. Resumo: obrigatório e boa prática", table("Resumo", ["Requisito", "Obrigatório / Boa prática", "WCAG"], doc.resumo, { hideCaption: true }));
  section("fontes", "11. Fontes e histórico", `${list(doc.fontes.map(([t, u]) => `<a href="${u}">${esc(t)}</a>`))}
<h3>Histórico</h3>
${list(doc.historico.map(esc))}`);

  const header = `<nav class="doc-breadcrumb" aria-label="Localização"><ol><li><a href="../index.html">Início</a></li><li>Componentes</li><li><a href="botao.html" aria-current="page">${doc.nome}</a></li></ol></nav>
<h1>${doc.nome}</h1>
<p class="doc-lead">${doc.lead}</p>
<ul class="doc-tags" aria-label="Estado da ficha"><li>${doc.nivel}</li><li>WCAG 2.2 AA</li><li>${doc.estado}</li><li>Revisto a ${doc.revisto}</li></ul>`;

  return page({ title: doc.nome, depth: 1, current: doc.slug, toc, main: `${header}\n${sections.join("\n")}` });
}

function indexPage(docs) {
  const core = loadTheme(defaultTheme.file).tokens;
  const floors = Object.keys(core).filter((n) => n.startsWith("a11y.")).map((n) => [`<code>${n}</code>`, `<code>${toCss(core[n].$type, resolve(core, n))}</code>`, esc(core[n].$description ?? "")]);
  const main = `<h1>Master Design System</h1>
<p class="doc-lead">Base reutilizável para começar qualquer projeto: um Core de tokens e regras de acessibilidade, componentes Web em HTML, CSS e ARIA e, numa segunda fase, componentes para apps. Cada projeto cria o seu tema; os componentes, a documentação e as validações são feitos uma vez.</p>
<section aria-labelledby="estrutura"><h2 id="estrutura">Estrutura</h2>
${table("Estrutura do sistema", ["Parte", "O que contém", "Estado"], [
    ["Core", "Tokens DTCG (primitivos, semânticos, de componente), pisos de acessibilidade, validação de contraste.", "Piloto"],
    ["Web", "Componentes HTML/CSS/ARIA responsivos e esta documentação.", "Piloto: Botão"],
    ["Apps", "Componentes para apps, a partir dos mesmos tokens.", "Fase 2"],
  ], { hideCaption: true })}
</section>
<section aria-labelledby="componentes"><h2 id="componentes">Componentes</h2>
<ul class="doc-cards">${docs.map((d) => `<li><h3><a href="componentes/${d.slug}.html">${d.nome}</a></h3><p>${d.lead}</p><p class="doc-muted">${d.nivel} · ${d.estado}</p></li>`).join("")}</ul>
</section>
<section aria-labelledby="temas"><h2 id="temas">Temas</h2>
<p>Cada tema só define tokens semânticos. Não pode redefinir primitivos nem os pisos de acessibilidade, e só é publicado se todos os pares de contraste passarem.</p>
${table("Temas disponíveis", ["Tema", "Descrição", "Esquema"], themes.map((t) => [esc(t.name) + (t.default ? " (por defeito)" : ""), esc(t.description), t.colorScheme === "dark" ? "Escuro" : "Claro"]), { hideCaption: true })}
</section>
<section aria-labelledby="pisos"><h2 id="pisos">Pisos de acessibilidade</h2>
<p>Valores mínimos do Core. Nenhum tema os pode baixar; o validador falha se algum componente ficar abaixo.</p>
${table("Pisos de acessibilidade do Core", ["Token", "Valor", "Porquê"], floors, { hideCaption: true })}
</section>`;
  return page({ title: "Início", depth: 0, current: "inicio", main });
}

const docs = [];
for (const c of readdirSync(join(ROOT, "components"))) {
  const file = join(ROOT, "components", c, `${c}.doc.mjs`);
  if (existsSync(file)) docs.push((await import(pathToFileURL(file))).default);
}
mkdirSync(join(ROOT, "docs", "componentes"), { recursive: true });
for (const d of docs) {
  writeFileSync(join(ROOT, "docs", "componentes", `${d.slug}.html`), componentPage(d));
  console.log(`✓ docs/componentes/${d.slug}.html`);
}
writeFileSync(join(ROOT, "docs", "index.html"), indexPage(docs));
console.log("✓ docs/index.html");
