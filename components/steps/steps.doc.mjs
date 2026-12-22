import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "steps", slug: "passos", nome: "Passos", nivel: "Molécula", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Indicador dos passos de um processo (checkout, candidatura).",
  medir: ".steps li",
  exemplos: [{ id: "passos", titulo: "Passo 2 de 3", nota: "Feito: link com «(concluído)» escondido e visto. Atual: aria-current=\"step\" e negrito. Futuro: texto." }],
  escala: { exemplo: "passos", texto: ["Os passos quebram linha; abaixo de 480 px ficam em coluna."] },
  proposito: ["<strong>Quando usar:</strong> processos de 3 a 6 passos em que ajuda saber onde se está.", "<strong>Quando não usar:</strong> para navegar entre páginas sem ordem: «Breadcrumbs» ou menu."],
  fazerEvitar: [["Título da página repete o passo («Pagamento (passo 2 de 3)»).", "Indicador como única informação de onde se está."], ["Passos futuros em texto.", "Passos futuros como links."]],
  codigoNotas: ["<code>&lt;nav aria-label=\"Passos do processo\"&gt;</code> com <code>&lt;ol&gt;</code>: o leitor diz «3 itens».", "Passo atual com <code>aria-current=\"step\"</code>.", "Ao mudar de passo, o foco vai para o <code>&lt;h1&gt;</code> do passo novo."],
  interacao: [["Tab", "Passa só pelos links (passos feitos)."], ["Mudar de passo", "O foco vai para o título do passo novo."]],
  anuncio: ["«Passos do processo, navegação · lista com 3 itens · Dados pessoais (concluído), link · Pagamento, passo atual · Confirmação»."],
  wcag: [
    ["1.3.1 Informação e relações", "A", "<code>&lt;ol&gt;</code> dentro de <code>&lt;nav&gt;</code> com nome; aria-current.", "Inspetor de acessibilidade."],
    ["1.4.1 Utilização da cor", "A", "Estado por número, visto e peso.", "Escala de cinzentos."],
    ["1.4.3 Contraste (mínimo)", "AA", "Texto ≥ 4,5:1, incluindo passos futuros.", "Automático no CI."],
    ["1.4.11 Contraste não textual", "AA", "Marcadores ≥ 3:1.", "Automático no CI."],
    ["2.4.3 Ordem do foco", "A", "Foco no título do passo novo.", "Concluir um passo."],
    ["2.4.8 Localização", "AAA", "aria-current=\"step\" (recomendado).", "Ouvir «passo atual»."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "Texto dos três estados com pelo menos 4,5:1; marcadores com pelo menos 3:1, em todos os temas.", foco: false }),
    { grupo: "gerais", nome: "Estados sem cor", descricao: "Feito, atual e futuro distinguem-se em escala de cinzentos.", nivel: "A", sc: "1.4.1", estado: "manual" },
    { grupo: "teclado", nome: "Foco no título ao avançar", descricao: "Depende da página do projeto.", nivel: "A", sc: "2.4.3", estado: "condicional" },
    { grupo: "leitor", nome: "Passo atual lido", descricao: "«Pagamento, passo atual».", nivel: "A", sc: "1.3.1", estado: "manual" },
  ],
  resumo: [["<code>&lt;ol&gt;</code> em <code>&lt;nav&gt;</code> com nome", "Obrigatório", "1.3.1"], ["aria-current=\"step\"", "Obrigatório", "1.3.1"], ["Estados não só por cor", "Obrigatório", "1.4.1"], ["Foco no título ao mudar de passo", "Boa prática", "2.4.3"]],
  fontes: [["W3C · Multi-page forms", "https://www.w3.org/WAI/tutorials/forms/multi-page/"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma. Nível do 2.4.8 corrigido para AAA (recomendação); o aria-current fica obrigatório pelo 1.3.1."],
};
