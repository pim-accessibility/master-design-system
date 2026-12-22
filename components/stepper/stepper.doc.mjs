import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "stepper", slug: "contador", nome: "Contador", nivel: "Molécula", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Dois botões que aumentam e diminuem uma quantidade pequena com limites (pessoas, unidades).",
  medir: ".stepper__label, output",
  exemplos: [{ id: "contador", titulo: "Adultos (1 a 6)", nota: "No limite, o botão fica aria-disabled: continua focável e não faz nada. O novo valor é anunciado pelo <output aria-live>." }],
  proposito: [
    "<strong>Quando usar:</strong> quantidades pequenas com limites conhecidos (pessoas, unidades de um produto).",
    "<strong>Quando usar outra coisa:</strong> valores grandes ou livres: campo numérico. Poucos valores com nome: radios ou select.",
  ],
  fazerEvitar: [
    ["<code>aria-disabled</code> no limite.", "<code>disabled</code> no limite (o foco salta para o início da página)."],
    ["Nome que diz o que muda («Adicionar adulto»).", "«+» e «−» sem nome."],
    ["Com vários contadores, nome com contexto («Adicionar adulto, quarto 1»).", "Nomes iguais em contadores diferentes."],
  ],
  codigoNotas: [
    "Grupo com nome: <code>role=\"group\" aria-labelledby</code>.",
    "Botões só ícone (ver «Botão»), com aria-label.",
    "Valor num <code>&lt;output aria-live=\"polite\"&gt;</code>.",
  ],
  interacao: [["Tab", "Botão − → botão +. O valor não recebe foco."], ["Enter / Espaço", "Mudam o valor; o foco fica no botão."], ["No limite", "O botão continua focável e não faz nada."]],
  anuncio: ["Ao entrar: «Adultos, agrupamento · Remover adulto, botão, indisponível».", "Ao premir +: «2»."],
  wcag: [
    ["1.3.1 Informação e relações", "A", "Grupo com nome.", "Inspetor de acessibilidade."],
    ["2.4.3 Ordem do foco", "A", "O foco não se perde no limite.", "Chegar ao limite com o teclado."],
    ["4.1.2 Nome, função, valor", "A", "Botões com nome; estado indisponível no limite.", "Leitor de ecrã."],
    ["4.1.3 Mensagens de estado", "AA", "Novo valor anunciado sem mover o foco.", "Premir + com o leitor."],
    ["2.5.8 Tamanho do alvo (mínimo)", "AA", "Botões de 48 px.", "Ver «Botão»."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "Etiqueta e valor com pelo menos 4,5:1 em todos os temas (botões: ver «Botão»).", foco: false }),
    { grupo: "teclado", nome: "Foco no limite", descricao: "Ao chegar a 6, o botão + continua com foco.", nivel: "A", sc: "2.4.3", estado: "manual" },
    { grupo: "leitor", nome: "Valor anunciado", descricao: "Ao premir, o novo valor é lido.", nivel: "AA", sc: "4.1.3", estado: "manual" },
    { grupo: "leitor", nome: "Indisponível no limite", descricao: "«Remover adulto, botão, indisponível» com 1 adulto.", nivel: "A", sc: "4.1.2", estado: "manual" },
  ],
  resumo: [
    ["Botões com nome que diz o que mudam", "Obrigatório", "4.1.2"],
    ["aria-disabled no limite (foco não se perde)", "Obrigatório", "2.4.3"],
    ["Valor anunciado (aria-live)", "Obrigatório", "4.1.3"],
  ],
  fontes: [["GOV.UK · Question pages (quantidades)", "https://design-system.service.gov.uk/patterns/question-pages/"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma."],
};
