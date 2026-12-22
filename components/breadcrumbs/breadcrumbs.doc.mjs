import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "breadcrumbs", slug: "breadcrumbs", nome: "Breadcrumbs", nivel: "Molécula", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Caminho de navegação até à página atual.",
  medir: ".breadcrumbs li",
  exemplos: [{ id: "breadcrumbs", titulo: "Início › Serviços › Licenças", nota: "<nav> com nome próprio; separador em CSS; a página atual é texto (sem link) com aria-current=\"page\"." }],
  proposito: ["<strong>Quando usar:</strong> em páginas internas com dois ou mais níveis de hierarquia.", "<strong>Quando não usar:</strong> na página inicial, ou para os passos de um processo («Passos»)."],
  fazerEvitar: [["Separadores em CSS (ou aria-hidden).", "Separadores «/» ou «>» em texto lido."], ["Nome «Localização» no nav.", "Nav sem nome (confunde-se com o menu)."], ["Página atual em texto com aria-current.", "Link para a própria página."]],
  codigoNotas: ["<code>&lt;nav aria-label=\"Localização\"&gt;</code> com <code>&lt;ol&gt;</code>.", "Página atual em texto, sem link, com <code>aria-current=\"page\"</code> no <code>&lt;li&gt;</code>: um link para a própria página não leva a lado nenhum.", "Separador com <code>content: \"›\" / \"\"</code>: não é lido."],
  interacao: [["Tab", "Passa por cada link."], ["Enter", "Navega."]],
  anuncio: ["«Localização, navegação · lista com 3 itens · Início, link · Serviços, link · página atual, Licenças»."],
  wcag: [
    ["1.3.1 Informação e relações", "A", "<code>&lt;nav&gt;</code> com nome + <code>&lt;ol&gt;</code>.", "Lista de landmarks."],
    ["1.4.3 Contraste (mínimo)", "AA", "Texto ≥ 4,5:1.", "Automático no CI."],
    ["2.4.4 Finalidade do link (em contexto)", "A", "Links com texto claro.", "Lista de links."],
    ["2.4.8 Localização", "AAA", "aria-current=\"page\" (recomendado).", "Ouvir «página atual»."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "Links e página atual com pelo menos 4,5:1 em todos os temas.", foco: false }),
    { grupo: "leitor", nome: "Landmark com nome", descricao: "Aparece como «Localização» na lista de landmarks.", nivel: "A", sc: "1.3.1", estado: "manual" },
    { grupo: "leitor", nome: "Separadores não lidos", descricao: "As setas pela lista não leem «›».", nivel: "A", sc: "1.3.1", estado: "manual" },
    { grupo: "leitor", nome: "Página atual", descricao: "«página atual» no último item.", nivel: "AAA", sc: "2.4.8", estado: "manual" },
  ],
  resumo: [["<code>&lt;nav&gt;</code> com nome + <code>&lt;ol&gt;</code>", "Obrigatório", "1.3.1"], ["Links com texto claro", "Obrigatório", "2.4.4"], ["Página atual em texto com aria-current=\"page\"", "Boa prática", "2.4.8"], ["Separadores escondidos", "Boa prática", "—"]],
  fontes: [["APG · Breadcrumb Pattern", "https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma.", "22 dez. 2026 — Decisão: a página atual é texto, sem link, com aria-current=\"page\" (como o Implementation Guidelines)."],
};
