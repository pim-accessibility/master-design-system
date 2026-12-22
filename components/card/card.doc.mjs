import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "card", slug: "cartao", nome: "Cartão", nivel: "Molécula", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Cartão de um item com imagem, título, preço e ação. Um só link esticado: o do título.",
  medir: ".card__title, .card__price, .button",
  exemplos: [{ id: "produto", titulo: "Produto", nota: "O cartão todo abre o link do título; o botão fica por cima do link e tem nome com contexto." }],
  escala: { exemplo: "produto", texto: ["Título, preço e botão crescem com o texto; o cartão aumenta de altura."] },
  proposito: ["<strong>Quando usar:</strong> listas de itens que se comparam ou se escolhem.", "<strong>Regra principal:</strong> um só link esticado (o do título); os botões ficam à parte."],
  fazerEvitar: [["Link só no título, esticado com CSS.", "Cartão todo dentro de um <code>&lt;a&gt;</code> (nome do link enorme)."], ["Título antes da imagem no código.", "Imagem primeiro na ordem de leitura."], ["Botões com nome com contexto («Adicionar ao carrinho: Cadeira»).", "Vários botões «Adicionar» iguais."]],
  codigoNotas: ["<code>&lt;article&gt;</code> + título <code>&lt;hN&gt;</code>: o leitor salta de cartão em cartão pelos cabeçalhos.", "Imagem com <code>alt=\"\"</code> quando o título já diz o que é.", "Ordem visual com CSS (order), mantendo a leitura lógica.", "Foco visível em todo o cartão quando o link tem foco."],
  interacao: [["Tab", "Link do título → botão do cartão."], ["Clique", "Em qualquer ponto do cartão abre o link, exceto no botão."]],
  anuncio: ["«Cadeira de madeira, link, título nível 3»."],
  wcag: [
    ["1.1.1 Conteúdo não textual", "A", "alt adequado na imagem.", "Leitor de ecrã."],
    ["1.3.1 Informação e relações", "A", "Título como cabeçalho dentro de article.", "Tecla H."],
    ["1.3.2 Sequência com significado", "A", "Título antes da imagem no código.", "Ler com o leitor."],
    ["1.4.3 Contraste (mínimo)", "AA", "Texto ≥ 4,5:1.", "Automático no CI."],
    ["2.4.4 Finalidade do link (em contexto)", "A", "Link com nome curto e claro.", "Lista de links."],
    ["2.4.7 Foco visível", "AA", "Foco em todo o cartão.", "Tab."],
    ["2.5.3 Rótulo no nome", "A", "Botões com contexto, a começar pelo texto visível.", "Inspetor de acessibilidade."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "Título e texto com pelo menos 4,5:1; foco com pelo menos 3:1, em todos os temas." }),
    { grupo: "leitor", nome: "Um só link por cartão", descricao: "Na lista de links aparece só o título.", nivel: "A", sc: "2.4.4", estado: "manual" },
    { grupo: "leitor", nome: "Saltar por cabeçalhos", descricao: "Tecla H vai de cartão em cartão.", nivel: "A", sc: "1.3.1", estado: "manual" },
    { grupo: "teclado", nome: "Foco visível no cartão", descricao: "O cartão todo mostra o foco.", nivel: "AA", sc: "2.4.7", estado: "manual" },
  ],
  resumo: [["Título como cabeçalho", "Obrigatório", "1.3.1 / 2.4.6"], ["Link com nome curto e claro", "Obrigatório", "2.4.4"], ["alt adequado na imagem", "Obrigatório", "1.1.1"], ["Um só link esticado", "Boa prática", "—"]],
  fontes: [["Inclusive Components · Cards", "https://inclusive-components.design/cards/"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma."],
};
