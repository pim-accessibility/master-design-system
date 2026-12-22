import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "skip-link", slug: "link-de-salto", nome: "Link de salto", nivel: "Átomo", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Primeiro link da página: aparece ao primeiro Tab e leva diretamente ao conteúdo principal, saltando o cabeçalho e a navegação.",
  medir: "p",
  exemplos: [
    { id: "link-de-salto", titulo: "Link de salto", nota: "Clique dentro do exemplo e prima Tab: o link aparece. Enter leva o foco para o conteúdo." },
  ],
  proposito: [
    "<strong>Quando usar:</strong> em todas as páginas com cabeçalho e navegação repetidos antes do conteúdo.",
    "<strong>Porquê sempre:</strong> a 2.4.1 também se cumpre com landmarks e cabeçalhos, mas o link de salto é o único mecanismo que serve a quem usa só teclado sem leitor de ecrã.",
    "Regras gerais de links: ver «Link».",
  ],
  fazerEvitar: [
    ["Primeiro elemento do <code>&lt;body&gt;</code>.", "Depois do logótipo ou do menu."],
    ["Escondido com transform até receber foco.", "<code>display: none</code> ou <code>visibility: hidden</code> (sai da ordem de tabulação)."],
    ["Destino <code>&lt;main id=\"conteudo\" tabindex=\"-1\"&gt;</code>.", "Destino sem tabindex: em alguns navegadores o foco não chega."],
  ],
  codigoNotas: [
    "É um <code>&lt;a href=\"#conteudo\"&gt;</code> normal e o primeiro elemento do <code>&lt;body&gt;</code>.",
    "O destino com <code>tabindex=\"-1\"</code> garante que o foco chega lá em todos os navegadores; a classe <code>skip-link-target</code> tira-lhe o anel de foco (não é um controlo).",
    "Escondido visualmente até receber foco; nunca <code>display: none</code> nem <code>visibility: hidden</code>.",
    "Com cabeçalho fixo: o link aparece por cima dele (z-index), para não ficar tapado (2.4.11).",
  ],
  interacao: [
    ["Tab (no topo da página)", "É o primeiro tab stop e aparece no ecrã."],
    ["Enter", "Ativa; o foco passa para o conteúdo principal."],
  ],
  anuncio: ["«Saltar para o conteúdo, link». Ao ativar, o leitor continua a partir do início do conteúdo principal."],
  wcag: [
    ["2.4.1 Ignorar blocos", "A", "Mecanismo para saltar blocos repetidos.", "Tab no topo da página."],
    ["2.4.3 Ordem do foco", "A", "Depois de ativar, o foco segue no conteúdo principal.", "Enter e depois Tab."],
    ["2.4.7 Foco visível", "AA", "Fica visível quando recebe foco.", "Premir Tab uma vez."],
    ["2.4.11 Foco não oculto (mínimo)", "AA", "Não fica tapado por um cabeçalho fixo.", "Ver com cabeçalho fixo."],
    ["1.4.3 Contraste (mínimo)", "AA", "Texto ≥ 4,5:1 com o fundo do link.", "Automático no CI."],
    ["1.4.11 Contraste não textual", "AA", "Anel de foco ≥ 3:1.", "Automático no CI."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "O texto tem pelo menos 4,5:1 com o fundo do link de salto, em todos os temas.", alvo: true }),
    { grupo: "teclado", nome: "É o primeiro tab stop", descricao: "Ao carregar a página e premir Tab, o foco vai para o link de salto.", nivel: "A", sc: "2.4.1", estado: "manual" },
    { grupo: "teclado", nome: "Fica visível com foco", descricao: "O link aparece no ecrã ao receber foco.", nivel: "AA", sc: "2.4.7", estado: "manual" },
    { grupo: "teclado", nome: "Leva ao conteúdo", descricao: "Enter e depois Tab: o foco está no primeiro elemento do conteúdo.", nivel: "A", sc: "2.4.3", estado: "manual" },
    { grupo: "teclado", nome: "Não tapado por cabeçalho fixo", descricao: "Depende do cabeçalho do projeto.", nivel: "AA", sc: "2.4.11", estado: "condicional" },
    { grupo: "leitor", nome: "Anúncio", descricao: "«Saltar para o conteúdo, link»; ao ativar, a leitura continua no conteúdo principal.", nivel: "A", sc: "4.1.2", estado: "manual" },
  ],
  resumo: [
    ["Mecanismo para saltar blocos repetidos", "Obrigatório (um dos mecanismos)", "2.4.1"],
    ["Link de salto como primeiro tab stop", "Boa prática", "—"],
    ["Visível quando recebe foco", "Obrigatório", "2.4.7"],
    ["Não tapado por cabeçalho fixo", "Obrigatório", "2.4.11"],
    ["Destino com <code>tabindex=\"-1\"</code>", "Boa prática", "2.4.3"],
  ],
  fontes: [
    ["Understanding 2.4.1 Bypass Blocks", "https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html"],
    ["WebAIM · Skip Navigation Links", "https://webaim.org/techniques/skipnav/"],
  ],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma. Terminologia uniformizada: «link» (antes «ligação»)."],
};
