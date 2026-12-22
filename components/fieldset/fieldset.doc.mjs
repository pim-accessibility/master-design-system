import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "fieldset", slug: "grupo-de-opcoes", nome: "Grupo de opções", nivel: "Molécula", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Várias opções que respondem à mesma pergunta, dentro de &lt;fieldset&gt; com a pergunta no &lt;legend&gt;.",
  medir: "legend, .radio label, .checkbox label, .error-message",
  exemplos: [
    { id: "radios", titulo: "Uma resposta (radios)", nota: "Todos os radios têm o mesmo name: é isso que dá as setas e o «1 de 2»." },
    { id: "caixas", titulo: "Várias respostas (caixas)", nota: "Cada caixa é um tab stop. A ajuda diz que se podem escolher várias." },
    { id: "com-erro", titulo: "Com erro", nota: "Erro ligado ao fieldset por aria-describedby e barra lateral (não só cor)." },
  ],
  proposito: [
    "<strong>Quando usar:</strong> sempre que duas ou mais opções respondem à mesma pergunta («Forma de entrega»).",
    "<strong>Radios ou caixas?</strong> Uma resposta: radios. Várias: caixas de verificação.",
    "<strong>Quando não usar:</strong> uma caixa sozinha (aceitar termos) não leva fieldset. Mais de 7 opções: considerar um select.",
    "Átomos: «Checkbox e Radio». Opções com descrição e preço: «Opção em cartão».",
  ],
  fazerEvitar: [
    ["Pergunta clara no <code>&lt;legend&gt;</code>.", "Título solto por cima das opções."],
    ["Obrigatório indicado em texto no legend.", "Só um asterisco."],
    ["Escolher sem mudar de página.", "Enviar o formulário ao escolher (3.2.2)."],
  ],
  codigoNotas: [
    "O <code>&lt;legend&gt;</code> é o nome do grupo e é lido ao entrar no grupo.",
    "Radios do grupo com o mesmo name.",
    "Erro: <code>aria-describedby</code> no fieldset a apontar para a mensagem.",
  ],
  interacao: [
    ["Tab (radios)", "Entra pela opção marcada (ou pela primeira); Tab sai do grupo."],
    ["Setas (radios)", "Mudam e marcam."],
    ["Tab / Espaço (caixas)", "Cada caixa é um tab stop; Espaço marca e desmarca."],
  ],
  anuncio: ["«Forma de entrega, agrupamento · Entrega em casa, botão de opção, marcado, 1 de 2»."],
  wcag: [
    ["1.3.1 Informação e relações", "A", "<code>&lt;fieldset&gt;</code> + <code>&lt;legend&gt;</code>.", "Inspetor de acessibilidade."],
    ["1.4.3 Contraste (mínimo)", "AA", "Pergunta, etiquetas e erro ≥ 4,5:1.", "Automático no CI."],
    ["2.1.1 Teclado", "A", "Setas no grupo de radios; um só tab stop.", "Só teclado."],
    ["3.2.2 Ao introduzir dados", "A", "Escolher não muda de contexto.", "Escolher e observar."],
    ["3.3.1 Identificação do erro", "A", "Erro ligado ao fieldset.", "Enviar sem escolher."],
    ["3.3.2 Etiquetas ou instruções", "A", "Pergunta clara no legend.", "Ler a pergunta."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "Pergunta, etiquetas e erro com pelo menos 4,5:1; barra de erro com pelo menos 3:1, em todos os temas.", foco: false }),
    { grupo: "teclado", nome: "Setas no grupo", descricao: "Um só tab stop; as setas mudam a opção.", nivel: "A", sc: "2.1.1", estado: "manual" },
    { grupo: "leitor", nome: "Pergunta lida ao entrar", descricao: "«Forma de entrega, agrupamento».", nivel: "A", sc: "1.3.1", estado: "manual" },
    { grupo: "leitor", nome: "Erro lido", descricao: "A mensagem de erro é lida ao entrar no grupo.", nivel: "A", sc: "3.3.1", estado: "manual" },
  ],
  resumo: [
    ["<code>&lt;fieldset&gt;</code> + <code>&lt;legend&gt;</code>", "Obrigatório", "1.3.1"],
    ["Pergunta clara no legend", "Obrigatório", "3.3.2"],
    ["Radios com o mesmo name", "Obrigatório", "2.1.1 / 4.1.2"],
    ["Sem mudança de contexto ao escolher", "Obrigatório", "3.2.2"],
    ["Opções em lista vertical", "Boa prática", "—"],
  ],
  fontes: [["W3C · Grouping controls", "https://www.w3.org/WAI/tutorials/forms/grouping/"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma."],
};
