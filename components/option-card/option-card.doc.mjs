import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "option-card", slug: "opcao-em-cartao", nome: "Opção em cartão", nivel: "Molécula", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Radio nativo com título, descrição e preço, num cartão que é todo área de clique.",
  medir: ".option-card__title, .option-card__price, .option-card__desc",
  exemplos: [{ id: "planos", titulo: "Escolher um plano", nota: "Seleção com três sinais: borda mais grossa, fundo e círculo marcado." }],
  escala: { exemplo: "planos", texto: ["Com texto maior ou ecrã estreito, o preço passa para baixo do título sem cortar."] },
  proposito: [
    "<strong>Quando usar:</strong> para comparar opções que precisam de explicação (planos, tarifas, modos de envio).",
    "<strong>Quando usar outra coisa:</strong> opções de uma palavra: «Grupo de opções». Várias escolhas: caixas de verificação.",
    "Não misturar cartões e radios simples no mesmo grupo.",
  ],
  fazerEvitar: [
    ["Título primeiro, depois preço e descrição.", "Preço ou ícone antes do título."],
    ["Preço em texto com unidade.", "Preço em imagem."],
    ["Cartão sem links nem botões.", "Links dentro do cartão (ficam no nome do radio)."],
  ],
  estados: [
    ["Não selecionado", "—", "Borda de 1 px e círculo vazio."],
    ["Selecionado", "<code>:has(:checked)</code>", "Borda de 3 px, fundo e círculo marcado."],
    ["Foco", "<code>:has(:focus-visible)</code>", "Anel à volta de todo o cartão."],
  ],
  codigoNotas: [
    "Radio nativo dentro de um <code>&lt;label&gt;</code>: o cartão inteiro é a área de clique.",
    "O nome do radio inclui título, preço e descrição; se a descrição for longa, <code>&lt;label&gt;</code> só com o título e a descrição ligada por aria-describedby.",
    "Dentro de um «Grupo de opções» (<code>&lt;fieldset&gt;</code>).",
  ],
  interacao: [["Tab", "Entra pela opção marcada; Tab sai do grupo."], ["Setas", "Mudam e marcam."]],
  anuncio: ["«Escolha o plano, agrupamento · Plano Básico 9,99 € / mês Cancelamento gratuito até 48 h antes., botão de opção, marcado, 1 de 2»."],
  wcag: [
    ["1.3.1 Informação e relações", "A", "Radio nativo dentro de fieldset.", "Inspetor de acessibilidade."],
    ["1.4.1 Utilização da cor", "A", "Três sinais de seleção, nunca só a cor da borda.", "Escala de cinzentos."],
    ["1.4.3 Contraste (mínimo)", "AA", "Título, descrição e preço ≥ 4,5:1, também selecionado.", "Automático no CI."],
    ["1.4.10 Reflow", "AA", "A 320 px, o preço passa para baixo.", "Automático no CI."],
    ["1.4.11 Contraste não textual", "AA", "Borda e círculo ≥ 3:1; foco ≥ 3:1.", "Automático no CI."],
    ["2.1.1 Teclado", "A", "Setas no grupo.", "Só teclado."],
    ["4.1.2 Nome, função, valor", "A", "Nome com título, preço e descrição.", "NVDA, setas no grupo."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "Texto com pelo menos 4,5:1 nos dois estados; borda e círculo com pelo menos 3:1, em todos os temas.", contrasteSc: "1.4.11" }),
    { grupo: "gerais", nome: "Seleção sem cor", descricao: "Em escala de cinzentos, a opção escolhida continua clara.", nivel: "A", sc: "1.4.1", estado: "manual" },
    { grupo: "teclado", nome: "Setas mudam a opção", descricao: "Um tab stop; setas mudam e o foco aparece à volta do cartão.", nivel: "A", sc: "2.1.1", estado: "manual" },
    { grupo: "leitor", nome: "Nome completo lido", descricao: "Título, preço e descrição, «marcado, 1 de 2».", nivel: "A", sc: "4.1.2", estado: "manual" },
  ],
  resumo: [
    ["Radio nativo dentro de fieldset", "Obrigatório", "1.3.1 / 4.1.2"],
    ["Seleção não só por cor", "Obrigatório", "1.4.1"],
    ["Contraste 3:1 da borda e do círculo", "Obrigatório", "1.4.11"],
    ["Título no início da etiqueta", "Boa prática", "—"],
    ["Sem elementos interativos dentro", "Boa prática", "—"],
  ],
  fontes: [["APG · Radio Group Pattern", "https://www.w3.org/WAI/ARIA/apg/patterns/radio/"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma."],
};
