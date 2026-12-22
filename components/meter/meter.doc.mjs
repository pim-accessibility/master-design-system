import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "meter", slug: "medidor", nome: "Medidor", nivel: "Molécula", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Barra que mostra uma quantidade dentro de um intervalo (espaço usado, pontos até ao próximo nível).",
  medir: ".meter label, .meter__value",
  exemplos: [{ id: "medidor", titulo: "Armazenamento", nota: "<meter> nativo com etiqueta; o valor também em texto visível." }],
  proposito: ["<strong>Quando usar:</strong> uma medida com mínimo e máximo conhecidos.", "<strong>Quando usar outra coisa:</strong> progresso de uma tarefa que avança (carregamento): <code>&lt;progress&gt;</code> ou role=\"progressbar\"."],
  fazerEvitar: [["Valor também em texto.", "Só a barra."], ["<code>&lt;meter&gt;</code> nativo.", "div sem rol nem valor."]],
  codigoNotas: ["Nativo: <code>&lt;label for&gt;</code> + <code>&lt;meter min max value&gt;</code>.", "Se o desenho não permitir meter: <code>role=\"meter\"</code> com aria-valuemin, max, now e aria-valuetext («1850 de 3000 pontos»).", "O texto visível tem aria-hidden para não ser lido duas vezes."],
  interacao: [["—", "Nenhuma. Não recebe foco."]],
  anuncio: ["«Armazenamento usado, medidor, 9,3 GB de 15 GB». O suporte de meter varia entre leitores."],
  wcag: [
    ["1.1.1 Conteúdo não textual", "A", "Valor também em texto.", "Ver o texto."],
    ["1.3.1 Informação e relações", "A", "Rol, nome e valor expostos.", "Inspetor de acessibilidade."],
    ["1.4.3 Contraste (mínimo)", "AA", "Etiqueta e valor ≥ 4,5:1.", "Automático no CI."],
    ["1.4.11 Contraste não textual", "AA", "Preenchido ≥ 3:1 face à pista.", "Automático no CI."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "Parte preenchida com pelo menos 3:1 face à pista; texto com pelo menos 4,5:1, em todos os temas.", contrasteSc: "1.4.11", foco: false }),
    { grupo: "leitor", nome: "Nome e valor lidos", descricao: "NVDA e VoiceOver leem o nome e o valor.", nivel: "A", sc: "1.3.1", estado: "manual" },
  ],
  resumo: [["Rol, nome e valor expostos", "Obrigatório", "1.3.1 / 4.1.2"], ["Valor também em texto", "Boa prática", "1.1.1"], ["Contraste 3:1 da barra", "Obrigatório", "1.4.11"]],
  fontes: [["APG · Meter Pattern", "https://www.w3.org/WAI/ARIA/apg/patterns/meter/"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma."],
};
