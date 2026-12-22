// Gera a documentação HTML a partir das fichas (components/*/*.doc.mjs), dos exemplos,
// dos tokens e do relatório de contraste (dist/contrast-report.json).
//
// Estrutura (inspirada no GOV.UK Design System e no USWDS):
//   docs/index.html
//   docs/componentes/<slug>/index.html          Visão geral (exemplos, escala de texto, variantes, código)
//   docs/componentes/<slug>/regras.html         Regras de uso
//   docs/componentes/<slug>/acessibilidade.html Acessibilidade (semântica, teclado, anúncio, WCAG, cor medida)
//   docs/componentes/<slug>/testes.html         Testes de acessibilidade (estado de cada teste)
//   docs/exemplos/<slug>/<exemplo>.html         Cada exemplo numa página própria (mostrado num iframe)
//
// O código mostrado em cada exemplo é o mesmo ficheiro que é renderizado: não há duas cópias.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync, rmSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { ROOT, listThemes, loadTheme, aliasOf, resolve, toCss } from "./lib/tokens.mjs";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const read = (...p) => readFileSync(join(ROOT, ...p), "utf8");
const write = (rel, html) => {
  const file = join(ROOT, "docs", rel);
  mkdirSync(join(file, ".."), { recursive: true });
  writeFileSync(file, html);
  console.log(`✓ docs/${rel}`);
};

const reportPath = join(ROOT, "dist", "contrast-report.json");
if (!existsSync(reportPath)) throw new Error("Falta dist/contrast-report.json. Corra primeiro: npm run validate");
const report = JSON.parse(readFileSync(reportPath, "utf8"));
const themes = listThemes();
const defaultTheme = themes.find((t) => t.default) ?? themes[0];

const WCAG_SLUG = {
  "1.1.1": "non-text-content", "1.3.1": "info-and-relationships", "1.4.1": "use-of-color", "1.4.3": "contrast-minimum",
  "1.4.4": "resize-text", "1.4.10": "reflow", "1.4.11": "non-text-contrast", "1.4.12": "text-spacing",
  "2.1.1": "keyboard", "2.4.3": "focus-order", "2.4.7": "focus-visible", "2.4.11": "focus-not-obscured-minimum",
  "2.5.3": "label-in-name", "2.5.8": "target-size-minimum", "4.1.2": "name-role-value", "4.1.3": "status-messages",
};
const wcagLink = (sc) => (WCAG_SLUG[sc] ? `<a href="https://www.w3.org/WAI/WCAG22/Understanding/${WCAG_SLUG[sc]}.html">${sc}</a>` : sc);

// ---------- peças ----------
const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
let tableCount = 0;
function table(caption, head, rows, { hideCaption = true } = {}) {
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
const details = (summary, body) => `<details class="doc-details"><summary>${summary}</summary>\n${body}\n</details>`;
const radios = (legend, name, options, checked) => `<fieldset class="doc-choice">
<legend>${legend}</legend>
${options.map(([v, l]) => `<label><input type="radio" name="${name}" value="${v}"${v === checked ? " checked" : ""}> ${esc(l)}</label>`).join("\n")}
</fieldset>`;
const themeRadios = () => radios("Tema dos exemplos", "tema", [defaultTheme, ...themes.filter((t) => t !== defaultTheme)].map((t) => [t.id, t.name]), defaultTheme.id);

let allDocs = [];

function page({ title, up, current, main, componente, tab }) {
  return `<!doctype html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · Master Design System</title>
<link rel="stylesheet" href="${up}../dist/tokens.css">
<link rel="stylesheet" href="${up}assets/docs.css">
<script type="module" src="${up}assets/docs.js"></script>
</head>
<body>
<a class="doc-skip" href="#conteudo">Saltar para o conteúdo</a>
<header class="doc-header">
<a class="doc-brand" href="${up}index.html"${current === "inicio" ? ' aria-current="page"' : ""}>Master Design System</a>
<span class="doc-version">v${allDocs[0]?.versao ?? "0.1.0"}</span>
</header>
<div class="doc-layout">
<nav class="doc-sidebar" aria-labelledby="nav-componentes">
<h2 id="nav-componentes" class="visually-hidden">Componentes</h2>
${NIVEIS.filter((n) => allDocs.some((d) => d.nivel === n)).map((n) => `<h3>${n}s</h3>
<ul>${allDocs.filter((d) => d.nivel === n).map((d) => {
  const atual = componente === d.slug;
  const sub = atual ? `<ul>${TABS.filter(([id]) => id !== "index").map(([id, l]) => `<li><a href="${up}componentes/${d.slug}/${id}.html"${tab === id ? ' aria-current="page"' : ""}>${l}</a></li>`).join("")}</ul>` : "";
  return `<li${atual ? ' class="is-open"' : ""}><a href="${up}componentes/${d.slug}/index.html"${atual && tab === "index" ? ' aria-current="page"' : ""}>${d.nome}</a>${sub}</li>`;
}).join("")}</ul>`).join("\n")}
</nav>
<main id="conteudo" tabindex="-1">
${main}
</main>
</div>
<footer class="doc-footer"><p>Master Design System · WCAG 2.2 AA · Páginas geradas a partir do repositório; não editar à mão.</p></footer>
<p id="doc-anuncio" role="status" class="visually-hidden"></p>
</body>
</html>
`;
}

const NIVEIS = ["Átomo", "Molécula", "Organismo"];
const TABS = [
  ["index", "Visão geral"],
  ["regras", "Regras de uso"],
  ["acessibilidade", "Acessibilidade"],
  ["testes", "Testes de acessibilidade"],
];
function componentHeader(doc, tab) {
  const label = TABS.find(([id]) => id === tab)[1];
  return `<nav class="doc-breadcrumb" aria-label="Localização"><ol>
<li><a href="../../index.html">Início</a></li>
<li><a href="index.html"${tab === "index" ? ' aria-current="page"' : ""}>${doc.nome}</a></li>
${tab === "index" ? "" : `<li><a href="${tab}.html" aria-current="page">${label}</a></li>`}
</ol></nav>
<h1>${doc.nome}${tab === "index" ? "" : `<span class="doc-h1-sub">${label}</span>`}</h1>
<p class="doc-lead">${doc.lead}</p>
<ul class="doc-tags" aria-label="Estado da ficha"><li>${doc.nivel}</li><li>WCAG 2.2 AA</li><li>${doc.estado}</li><li>Revisto a ${doc.revisto}</li></ul>
`;
}
const section = (id, title, body) => `<section aria-labelledby="${id}">\n<h2 id="${id}">${title}</h2>\n${body}\n</section>`;

// ---------- página de cada exemplo (aberta no iframe e num separador novo) ----------
function examplePage(doc, ex, html) {
  return `<!doctype html>
<html lang="pt-PT" data-theme="${defaultTheme.id}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Exemplo: ${esc(ex.titulo)} · ${doc.nome} · Master Design System</title>
<link rel="stylesheet" href="../../../dist/tokens.css">
<link rel="stylesheet" href="../../../dist/components.css">
<link rel="stylesheet" href="../../assets/exemplo.css">
<script>
  // Tema e escala de texto pelo endereço (?tema=…&texto=…), aplicados antes de desenhar a página.
  const p = new URLSearchParams(location.search);
  if (p.get("tema")) document.documentElement.dataset.theme = p.get("tema");
  if (p.get("texto")) document.documentElement.style.fontSize = Number(p.get("texto")) + "%";
</script>
${existsSync(join(ROOT, "components", doc.id, `${doc.id}.js`)) ? `<script type="module" src="../../../components/${doc.id}/${doc.id}.js"></script>\n` : ""}<script type="module" src="../../assets/exemplo.js"></script>
</head>
<body data-example="${ex.id}" data-component="${doc.id}">
<main class="exemplo">
<h1 class="visually-hidden">Exemplo: ${esc(ex.titulo)}</h1>
${html.trimEnd()}
</main>
</body>
</html>
`;
}
const exampleFrame = (doc, id, titulo, extra = "") => `<div class="doc-frame">
<p class="doc-frame__open"><a href="../../exemplos/${doc.slug}/${id}.html" target="_blank">Abrir este exemplo num novo separador</a></p>
<iframe src="../../exemplos/${doc.slug}/${id}.html" title="Exemplo: ${esc(titulo)}" data-example-frame${extra}></iframe>
</div>`;

// ---------- separadores ----------
function overview(doc) {
  const examples = doc.exemplos.map((ex) => {
    const html = read("components", doc.id, "examples", `${ex.id}.html`);
    return `<div class="doc-example">
<h3>${ex.titulo}</h3>
<p>${esc(ex.nota)}</p>
${exampleFrame(doc, ex.id, ex.titulo)}
${details(`Código HTML<span class="visually-hidden">: ${esc(ex.titulo)}</span>`, codeBlock("HTML", ex.titulo, html))}
</div>`;
  }).join("\n");

  const other = themes.find((t) => !t.default) ?? defaultTheme;
  const hasJs = existsSync(join(ROOT, "components", doc.id, `${doc.id}.js`));
  const escala = doc.escala
    ? section("escala", "Escala de texto", `${list(doc.escala.texto)}
${radios("Tamanho do texto no exemplo", "texto", [["100", "100 %"], ["150", "150 %"], ["200", "200 %"]], "100")}
${exampleFrame(doc, doc.escala.exemplo, `${doc.nome}: escala de texto`, " data-text-scale")}`)
    : "";
  const anatomia = [
    doc.variantes ? `<h3>Variantes</h3>\n${table(`Variantes: ${doc.nome}`, ["Variante", "Classe", "Quando usar"], doc.variantes)}${doc.variantesNota ? `\n<p>${doc.variantesNota}</p>` : ""}` : "",
    doc.estados ? `<h3>Estados</h3>\n${table(`Estados: ${doc.nome}`, ["Estado", "Como se obtém", "Aspeto"], doc.estados)}` : "",
    doc.tamanhos ? `<h3>Tamanho</h3>\n<p>${doc.tamanhos}</p>` : "",
  ].filter(Boolean).join("\n");

  const main = `${componentHeader(doc, "index")}
${section("exemplos", "Exemplos", `${themeRadios()}\n${examples}\n<p class="doc-note">Exemplos ilustrativos e sem marca: as cores, a tipografia e os raios vêm dos tokens do tema escolhido.</p>`)}
${escala}
${anatomia ? section("variantes", "Variantes, estados e tamanho", anatomia) : ""}
${doc.responsivo ? section("responsivo", "Comportamento responsivo", list(doc.responsivo)) : ""}
${section("codigo", "Como usar no código", `<p>Ligar o CSS dos tokens e do componente${hasJs ? " e o script" : ""}. O código completo está no repositório.</p>
${codeBlock("HTML", "ligar os ficheiros", `<link rel="stylesheet" href="master-design-system/dist/tokens.css">
<link rel="stylesheet" href="master-design-system/dist/components.css">${hasJs ? `\n<script type="module" src="master-design-system/components/${doc.id}/${doc.id}.js"></script>` : ""}

<!-- Tema: por defeito ${defaultTheme.name}. Para outro tema: -->
<html data-theme="${other.id}">`)}`)}
${section("historico", "Histórico", list(doc.historico.map(esc)))}`;
  return page({ title: doc.nome, up: "../../", componente: doc.slug, tab: "index", main });
}

function rules(doc) {
  const main = `${componentHeader(doc, "regras")}
${section("quando", "Quando usar", list(doc.proposito))}
${section("fazer", "Fazer e evitar", table("Fazer e evitar", ["Fazer", "Evitar"], doc.fazerEvitar))}`;
  return page({ title: `${doc.nome}: regras de uso`, up: "../../", componente: doc.slug, tab: "regras", main });
}

function accessibility(doc) {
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
    return `<h4>${esc(t.nome)}</h4>
${table(`Contraste medido · ${esc(t.nome)}`, ["Par a medir", "Critério", "Mínimo", "Cores", "Rácio", "Resultado"], rows)}
${table(`Pisos de acessibilidade · ${esc(t.nome)}`, ["Token", "Critério", "Piso", "Valor", "Resultado"], floors)}`;
  }).join("\n");

  const loaded = themes.map((t) => ({ t, tokens: loadTheme(t.file).tokens }));
  const prefix = doc.tokens ?? doc.id;
  const names = Object.keys(loaded[0].tokens).filter((n) => n.startsWith(`${prefix}.`));
  const tokenRows = names.map((n) => {
    const tok = loaded[0].tokens[n];
    return [`<code>${n}</code>`, aliasOf(tok) ? `<code>${aliasOf(tok)}</code>` : "—", ...loaded.map(({ tokens }) => {
      const v = toCss(tokens[n].$type, resolve(tokens, n));
      return tokens[n].$type === "color" ? `<span class="doc-swatch" style="background:${v}"></span>${esc(v)}` : `<code>${esc(v)}</code>`;
    })];
  });

  const main = `${componentHeader(doc, "acessibilidade")}
${section("semantica", "Semântica", list(doc.codigoNotas))}
${(doc.tabelasExtra ?? []).map((t, i) => section(`extra-${i}`, t.titulo, table(t.titulo, t.cabecalho, t.linhas))).join("\n")}
${section("teclado", "Teclado", table("Teclado", ["Tecla", "O que acontece"], doc.interacao))}
${section("anuncio", "Anúncio no leitor de ecrã", `<p>As formulações variam por leitor e versão: confirmar com gravações.</p>\n${list(doc.anuncio)}`)}
${section("wcag", "Critérios WCAG 2.2", table("Critérios WCAG 2.2 que se aplicam", ["Critério", "Nível", "O que exige neste componente", "Como verificar"], doc.wcag))}
${section("cor", "Contraste e pisos (medidos automaticamente)", `<p>Medido em cada build a partir dos tokens, em todos os temas. O rácio é truncado, nunca arredondado para cima: 4,49:1 não passa. Se um par obrigatório falhar, o build falha e o tema não é publicado. O texto de um botão desativado está isento do 1.4.3, mas o DS mantém-no legível.</p>
${contrastTables}
${tokenRows.length ? `<h3>Tokens usados</h3>${prefix !== doc.id ? `\n<p>Usa os tokens de <code>${prefix}.*</code>.</p>` : ""}
${table("Tokens do componente por tema", ["Token", "Referência", ...themes.map((t) => esc(t.name))], tokenRows)}` : ""}`)}
${section("resumo", "Resumo: obrigatório e boa prática", table("Resumo", ["Requisito", "Obrigatório / Boa prática", "WCAG"], doc.resumo))}
${section("fontes", "Fontes", list(doc.fontes.map(([t, u]) => `<a href="${u}">${esc(t)}</a>`)))}`;
  return page({ title: `${doc.nome}: acessibilidade`, up: "../../", componente: doc.slug, tab: "acessibilidade", main });
}

function tests(doc) {
  const LABEL = { auto: "Passou (automático)", manual: "Por testar", condicional: "Condicional" };
  const count = (e) => doc.testes.filter((t) => t.estado === e).length;
  const summary = table("Estado dos testes de acessibilidade", ["Total de testes", "Passou", "Condicional", "Falhou", "Por testar"], [[String(doc.testes.length), String(count("auto")), String(count("condicional")), "0", String(count("manual"))]]);
  const groups = doc.testesGrupos.map((g) => {
    const rows = doc.testes.filter((t) => t.grupo === g.id).map((t) => [
      `${t.nome}<br><span class="doc-muted doc-normal">${esc(t.descricao)}</span>`,
      t.nivel,
      wcagLink(t.sc),
      `<span class="doc-status doc-status--${t.estado}">${LABEL[t.estado]}</span>`,
      t.estado === "auto" ? `Em cada build (v${doc.versao})` : "—",
    ]);
    return `<section aria-labelledby="g-${g.id}">
<h3 id="g-${g.id}">${g.titulo}</h3>
<h4>Como testar</h4>
<p>${g.como}</p>
${table(g.titulo, ["Teste", "Nível", "Critério", "Estado", "Último teste"], rows)}
</section>`;
  }).join("\n");

  const main = `${componentHeader(doc, "testes")}
${section("estado", "Estado de acessibilidade", `${summary}
<ul class="doc-legend">
<li><strong>Passou (automático):</strong> verificado em cada build; se falhar, a versão não é publicada.</li>
<li><strong>Condicional:</strong> depende da página onde o componente é usado; tem de ser testado no projeto.</li>
<li><strong>Por testar:</strong> teste manual ainda não registado nesta versão.</li>
</ul>`)}
${section("projeto", "Testar no seu projeto", "<p>Os testes do Design System não garantem que a página final é acessível: o contexto, o conteúdo e a combinação de componentes mudam o resultado. Repita os testes manuais e os condicionais em cada projeto.</p>")}
${section("lista", "Lista de verificação", `<ul>${doc.testesGrupos.map((g) => `<li><a href="#g-${g.id}">${g.titulo}</a></li>`).join("")}</ul>\n${groups}`)}`;
  return page({ title: `${doc.nome}: testes de acessibilidade`, up: "../../", componente: doc.slug, tab: "testes", main });
}

function indexPage() {
  const core = loadTheme(defaultTheme.file).tokens;
  const floors = Object.keys(core).filter((n) => n.startsWith("a11y.")).map((n) => [`<code>${n}</code>`, `<code>${toCss(core[n].$type, resolve(core, n))}</code>`, esc(core[n].$description ?? "")]);
  const main = `<h1>Master Design System</h1>
<p class="doc-lead">Base reutilizável para começar qualquer projeto: um Core de tokens e regras de acessibilidade e componentes Web em HTML, CSS e ARIA. Cada projeto cria o seu tema; os componentes, a documentação e as validações são feitos uma vez.</p>
${NIVEIS.filter((n) => allDocs.some((d) => d.nivel === n)).map((n) => section(`nivel-${n}`, `${n}s`, `<ul class="doc-cards">${allDocs.filter((d) => d.nivel === n).map((d) => `<li><h3><a href="componentes/${d.slug}/index.html">${d.nome}</a></h3><p>${d.lead}</p><p class="doc-muted">${d.estado}</p></li>`).join("")}</ul>`)).join("\n")}
${section("temas", "Temas", `<p>Cada tema só define tokens semânticos. Não pode redefinir primitivos nem os pisos de acessibilidade, e só é publicado se todos os pares de contraste passarem.</p>
${table("Temas disponíveis", ["Tema", "Descrição", "Esquema"], themes.map((t) => [esc(t.name) + (t.default ? " (por defeito)" : ""), esc(t.description), t.colorScheme === "dark" ? "Escuro" : "Claro"]))}`)}
${section("pisos", "Pisos de acessibilidade", `<p>Valores mínimos do Core. Nenhum tema os pode baixar; o validador falha se algum componente ficar abaixo.</p>
${table("Pisos de acessibilidade do Core", ["Token", "Valor", "Porquê"], floors)}`)}`;
  return page({ title: "Início", up: "", current: "inicio", main });
}

// ---------- gerar ----------
for (const c of readdirSync(join(ROOT, "components"))) {
  const file = join(ROOT, "components", c, `${c}.doc.mjs`);
  if (existsSync(file)) allDocs.push((await import(pathToFileURL(file))).default);
}
allDocs.sort((a, b) => NIVEIS.indexOf(a.nivel) - NIVEIS.indexOf(b.nivel) || a.nome.localeCompare(b.nome, "pt"));
for (const dir of ["componentes", "exemplos"]) rmSync(join(ROOT, "docs", dir), { recursive: true, force: true });
for (const d of allDocs) {
  const ids = d.exemplos.map((e) => e.id);
  if (d.escala && !ids.includes(d.escala.exemplo)) ids.push(d.escala.exemplo);
  for (const id of ids) {
    const ex = d.exemplos.find((e) => e.id === id) ?? { id, titulo: `${d.nome}: escala de texto` };
    write(`exemplos/${d.slug}/${id}.html`, examplePage(d, ex, read("components", d.id, "examples", `${id}.html`)));
  }
  write(`componentes/${d.slug}/index.html`, overview(d));
  write(`componentes/${d.slug}/regras.html`, rules(d));
  write(`componentes/${d.slug}/acessibilidade.html`, accessibility(d));
  write(`componentes/${d.slug}/testes.html`, tests(d));
}
write("index.html", indexPage());
