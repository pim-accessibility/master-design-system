import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "error-summary", slug: "resumo-de-erros", nome: "Resumo de erros", nivel: "Molécula", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Caixa no topo do formulário que lista os erros, recebe o foco ao enviar e leva a cada campo.",
  medir: ".error-summary h2, .error-summary a, .field label",
  exemplos: [{ id: "resumo", titulo: "Ao enviar com 2 erros", nota: "Prima «Continuar»: o resumo aparece e recebe o foco; cada link leva ao campo." }],
  proposito: [
    "<strong>Quando usar:</strong> ao enviar um formulário com dois ou mais erros.",
    "<strong>Com um só erro:</strong> o foco vai diretamente ao campo; não é preciso resumo.",
    "Cada erro também aparece junto ao seu campo (ver «Campo»).",
  ],
  fazerEvitar: [
    ["Título com o número de erros.", "«Ocorreu um erro.»"],
    ["Link com o mesmo texto do erro junto ao campo.", "Textos diferentes no resumo e no campo."],
    ["Mover o foco para a caixa.", "Mover o foco e usar role=\"alert\" ao mesmo tempo (leitura duplicada)."],
  ],
  codigoNotas: [
    "<code>tabindex=\"-1\"</code> permite mover o foco para a caixa por script.",
    "O título diz quantos erros há; cada link leva ao id do campo.",
    "Mover o foco já faz a leitura. role=\"alert\" só se o resumo aparecer sem mover o foco.",
  ],
  interacao: [
    ["Enviar com erros", "O foco vai para a caixa."],
    ["Tab", "Percorre os links."],
    ["Enter", "Leva o foco ao campo com erro."],
    ["Corrigir e reenviar", "A caixa atualiza ou desaparece."],
  ],
  anuncio: ["«Corrija 2 erros antes de continuar, título nível 2 · lista com 2 itens · Escreva o seu nome, link…»."],
  wcag: [
    ["2.4.3 Ordem do foco", "A", "O foco vai para o resumo e depois para cada campo.", "Enviar com erros."],
    ["3.3.1 Identificação do erro", "A", "Erros descritos em texto.", "Enviar com erros."],
    ["3.3.3 Sugestão de erro", "AA", "Cada erro diz como corrigir.", "Ler os links."],
    ["1.4.3 Contraste (mínimo)", "AA", "Título e links ≥ 4,5:1.", "Automático no CI."],
    ["1.4.11 Contraste não textual", "AA", "Borda ≥ 3:1.", "Automático no CI."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "Título e links com pelo menos 4,5:1; borda com pelo menos 3:1, em todos os temas." }),
    { grupo: "teclado", nome: "Foco no resumo", descricao: "Ao enviar com erros, o foco vai para a caixa.", nivel: "A", sc: "2.4.3", estado: "manual" },
    { grupo: "teclado", nome: "Links levam ao campo", descricao: "Enter num link põe o foco no campo.", nivel: "A", sc: "2.4.3", estado: "manual" },
    { grupo: "leitor", nome: "Título e lista lidos", descricao: "Ao receber foco, o leitor lê o título e a lista, uma só vez.", nivel: "A", sc: "3.3.1", estado: "manual" },
  ],
  resumo: [
    ["Foco no resumo ao enviar com 2+ erros", "Obrigatório", "2.4.3 / 3.3.1"],
    ["Links para cada campo", "Boa prática", "—"],
    ["Mesmo texto no resumo e no campo", "Boa prática", "—"],
    ["Erros com sugestão", "Obrigatório", "3.3.3"],
  ],
  fontes: [["GOV.UK · Error summary", "https://design-system.service.gov.uk/components/error-summary/"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma."],
};
