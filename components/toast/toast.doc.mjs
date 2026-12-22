import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "toast", slug: "toast", nome: "Toast", nivel: "Molécula", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Aviso breve que aparece e desaparece, sem mover o foco.",
  medir: ".button, .toast p",
  exemplos: [{ id: "toast", titulo: "Guardado nos favoritos", nota: "Prima o botão: o aviso entra na região role=\"status\". Com a ação «Anular», não fecha sozinho; Esc fecha." }],
  proposito: ["<strong>Quando usar:</strong> confirmações de baixa importância, opcionalmente com «Anular».", "<strong>Quando não usar:</strong> erros, informação que a pessoa precisa de guardar, ou ações obrigatórias: «Alerta»."],
  fazerEvitar: [["Região role=\"status\" presente desde o carregamento.", "Criar a região só quando aparece o toast."], ["Pelo menos 6 s e pausa com rato ou foco.", "Toast que desaparece em 2–3 s."], ["Com ação, não fechar sozinho; a mesma ação existe noutro sítio.", "Ação importante só no toast."]],
  codigoNotas: ["Zona <code>role=\"status\" aria-live=\"polite\"</code> fixa na página.", "Botão de fechar com nome («Fechar aviso»).", "Com movimento reduzido, aparece sem deslizar."],
  interacao: [["Foco", "Não se move para o toast."], ["Tab", "A ação e o botão de fechar são alcançáveis enquanto o toast está visível."], ["Esc", "Fecha o toast."]],
  anuncio: ["«Guardado nos favoritos.», sem interromper o que está a ser lido."],
  wcag: [
    ["1.4.3 Contraste (mínimo)", "AA", "Texto e botões ≥ 4,5:1.", "Automático no CI."],
    ["2.2.1 Tempo ajustável", "A", "Pelo menos 6 s, pausa com rato ou foco; com ação não fecha sozinho.", "Esperar; passar o rato."],
    ["2.4.11 Foco não oculto (mínimo)", "AA", "Não tapar o elemento com foco.", "Tab com o toast visível."],
    ["4.1.2 Nome, função, valor", "A", "Botão de fechar com nome.", "Leitor de ecrã."],
    ["4.1.3 Mensagens de estado", "AA", "Mensagem anunciada com role=\"status\".", "Leitor de ecrã."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "Texto e botões com pelo menos 4,5:1 sobre o fundo do toast; foco com pelo menos 3:1, em todos os temas." }),
    { grupo: "gerais", nome: "Tempo e pausa", descricao: "Sem ação: fica pelo menos 6 s e pausa com rato ou foco. Com ação: não fecha sozinho.", nivel: "A", sc: "2.2.1", estado: "manual" },
    { grupo: "teclado", nome: "Esc fecha", descricao: "Com o foco no toast, Esc fecha-o.", nivel: "A", sc: "2.1.1", estado: "manual" },
    { grupo: "teclado", nome: "Não tapa o foco", descricao: "Depende da posição na página do projeto.", nivel: "AA", sc: "2.4.11", estado: "condicional" },
    { grupo: "leitor", nome: "Anunciado sem mover o foco", descricao: "O texto é lido e o foco fica no botão.", nivel: "AA", sc: "4.1.3", estado: "manual" },
  ],
  resumo: [["role=\"status\"", "Obrigatório", "4.1.3"], ["Tempo ajustável; com ação não fecha sozinho", "Obrigatório", "2.2.1"], ["Botão de fechar com nome", "Obrigatório", "4.1.2"]],
  fontes: [["Understanding 2.2.1 Timing Adjustable", "https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html"], ["Understanding 4.1.3 Status Messages", "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma. A pausa com rato ou foco passa a ser justificada pelo 2.2.1 (não pelo 1.4.13)."],
};
