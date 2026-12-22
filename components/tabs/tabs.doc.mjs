import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "tabs", slug: "tabs", nome: "Tabs", nivel: "Molécula", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Duas a seis vistas do mesmo conteúdo, mostradas uma de cada vez, com o teclado do padrão APG.",
  medir: "[role=tab], [role=tabpanel] p",
  exemplos: [{ id: "encomendas", titulo: "As minhas encomendas", nota: "Setas mudam de separador; Início e Fim vão ao primeiro e ao último. Só o ativo está na ordem de Tab." }],
  proposito: [
    "<strong>Quando usar:</strong> 2 a 6 vistas do mesmo tipo de conteúdo, vistas uma de cada vez.",
    "<strong>Quando usar outra coisa:</strong> se cada separador leva a outro URL, é navegação (links com aria-current), não tabs. Conteúdo que se lê em sequência: títulos ou «Acordeão».",
  ],
  fazerEvitar: [
    ["Uma só implementação partilhada.", "Reescrever o teclado em cada página."],
    ["Links quando cada vista tem endereço próprio.", "role=\"tab\" em links de navegação."],
    ["Separador ativo com indicador e negrito.", "Ativo só com mudança de cor."],
  ],
  codigoNotas: [
    "<code>role=\"tablist\"</code> com nome; cada <code>role=\"tab\"</code> com aria-controls e aria-selected.",
    "Roving tabindex: só o separador ativo tem tabindex 0.",
    "Painel com <code>tabindex=\"0\"</code> só quando não começa com um elemento focável.",
    "Ativação automática (setas mostram o painel) porque os painéis já estão carregados.",
  ],
  interacao: [["Tab", "Entra pelo separador ativo; o Tab seguinte vai para o painel."], ["← →", "Mudam de separador; dão a volta."], ["Início / Fim", "Primeiro e último."]],
  anuncio: ["«As minhas encomendas, lista de separadores · Ativas, separador, selecionado, 1 de 2»."],
  wcag: [
    ["1.3.1 Informação e relações", "A", "tablist, tab e tabpanel ligados.", "Inspetor de acessibilidade."],
    ["1.4.1 Utilização da cor", "A", "Ativo com indicador e negrito.", "Escala de cinzentos."],
    ["1.4.3 Contraste (mínimo)", "AA", "Texto dos separadores ≥ 4,5:1.", "Automático no CI."],
    ["1.4.11 Contraste não textual", "AA", "Indicador e foco ≥ 3:1.", "Automático no CI."],
    ["2.1.1 Teclado", "A", "Setas, Início e Fim.", "Só teclado."],
    ["4.1.2 Nome, função, valor", "A", "aria-selected atualizado.", "Leitor de ecrã."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "Texto com pelo menos 4,5:1; indicador com pelo menos 3:1, em todos os temas.", alvo: true }),
    { grupo: "teclado", nome: "Setas, Início e Fim", descricao: "Mudam de separador e mostram o painel.", nivel: "A", sc: "2.1.1", estado: "manual" },
    { grupo: "teclado", nome: "Um só tab stop na lista", descricao: "Tab vai do separador ativo para o painel.", nivel: "A", sc: "2.4.3", estado: "manual" },
    { grupo: "leitor", nome: "Função e posição", descricao: "«separador, selecionado, 1 de 2».", nivel: "A", sc: "4.1.2", estado: "manual" },
  ],
  resumo: [["Padrão APG (tablist, tab, tabpanel)", "Obrigatório", "1.3.1 / 4.1.2"], ["Teclado com setas", "Obrigatório", "2.1.1"], ["Ativo não só por cor", "Obrigatório", "1.4.1"], ["Links (não tabs) para navegar", "Boa prática", "—"]],
  fontes: [["APG · Tabs Pattern", "https://www.w3.org/WAI/ARIA/apg/patterns/tabs/"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma."],
};
