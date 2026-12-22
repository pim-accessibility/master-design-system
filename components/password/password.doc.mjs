import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "password", slug: "palavra-passe", nome: "Palavra-passe com requisitos", nivel: "Molécula", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  tokens: "field",
  lead: "Campo de palavra-passe com botão «Mostrar» e lista de requisitos em texto.",
  medir: ".field label, .requirements li",
  exemplos: [{ id: "criar", titulo: "Criar palavra-passe", nota: "Escreva no campo: cada requisito passa de «em falta» para «cumpre». O botão tem nome fixo e só muda aria-pressed." }],
  proposito: [
    "<strong>Quando usar:</strong> ao criar ou mudar uma palavra-passe com regras a cumprir.",
    "<strong>Início de sessão:</strong> só o campo com «Mostrar», sem requisitos, e <code>autocomplete=\"current-password\"</code>.",
    "Base: «Campo».",
  ],
  fazerEvitar: [
    ["Requisitos em texto («cumpre» / «em falta»).", "Requisitos só com cor verde e vermelha."],
    ["Nome do botão fixo; muda só aria-pressed.", "Trocar o nome entre «Mostrar» e «Ocultar» e o estado ao mesmo tempo."],
    ["Deixar colar e usar gestores de palavras-passe.", "Bloquear colar (3.3.8)."],
  ],
  codigoNotas: [
    "<code>autocomplete=\"new-password\"</code> deixa o gestor de palavras-passe sugerir uma.",
    "Requisitos ligados ao input por <code>aria-describedby</code>; são lidos ao entrar no campo, não a cada tecla.",
    "Botão: padrão APG de botão alternado (<code>aria-pressed</code>), com <code>aria-controls</code> para o campo.",
  ],
  interacao: [
    ["Tab", "Campo → botão «Mostrar»."],
    ["Enter / Espaço (no botão)", "Alternam mostrar e ocultar. O foco fica no botão e o texto não se perde."],
  ],
  anuncio: ["Campo: «Palavra-passe, editar protegido, 8 caracteres ou mais: em falta…».", "Botão: «Mostrar palavra-passe, botão de alternar, não premido» → «premido»."],
  wcag: [
    ["1.3.1 Informação e relações", "A", "Requisitos ligados por aria-describedby.", "Inspetor de acessibilidade."],
    ["1.3.5 Identificar a finalidade", "AA", "<code>autocomplete=\"new-password\"</code>.", "Gestor de palavras-passe."],
    ["1.4.1 Utilização da cor", "A", "Estado de cada requisito em texto e símbolo.", "Escala de cinzentos."],
    ["3.3.8 Autenticação acessível (mínimo)", "AA", "Colar permitido; gestores funcionam.", "Colar."],
    ["4.1.2 Nome, função, valor", "A", "Botão com nome e aria-pressed.", "Leitor de ecrã."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "Texto dos requisitos com pelo menos 4,5:1 em todos os temas (o campo e o botão são testados nas suas fichas).", foco: false }),
    { grupo: "gerais", nome: "Requisitos sem cor", descricao: "Cada requisito diz «cumpre» ou «em falta».", nivel: "A", sc: "1.4.1", estado: "manual" },
    { grupo: "teclado", nome: "Mostrar sem perder o texto", descricao: "Enter ou Espaço no botão mostra a palavra-passe; o foco fica no botão.", nivel: "A", sc: "2.1.1", estado: "manual" },
    { grupo: "teclado", nome: "Colar e gestor", descricao: "Colar funciona e o gestor sugere uma palavra-passe.", nivel: "AA", sc: "3.3.8", estado: "manual" },
    { grupo: "leitor", nome: "Requisitos lidos ao entrar", descricao: "O leitor lê os requisitos com o campo.", nivel: "A", sc: "1.3.1", estado: "manual" },
    { grupo: "leitor", nome: "Estado do botão", descricao: "«botão de alternar, premido / não premido».", nivel: "A", sc: "4.1.2", estado: "manual" },
  ],
  resumo: [
    ["Requisitos em texto, ligados por aria-describedby", "Obrigatório", "1.3.1 / 1.4.1"],
    ["Colar permitido", "Obrigatório", "3.3.8"],
    ["Botão com nome fixo e aria-pressed", "Boa prática", "4.1.2"],
    ["autocomplete new-password / current-password", "Obrigatório", "1.3.5"],
  ],
  fontes: [["Understanding 3.3.8 Accessible Authentication (Minimum)", "https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html"], ["APG · Button (toggle)", "https://www.w3.org/WAI/ARIA/apg/patterns/button/"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma."],
};
