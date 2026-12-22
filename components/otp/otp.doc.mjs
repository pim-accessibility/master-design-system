import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "otp", slug: "codigo-de-verificacao", nome: "Código de verificação", nivel: "Molécula", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  tokens: "field",
  lead: "Um só campo para o código enviado por SMS, email ou app, com preenchimento automático e colar.",
  medir: ".field label, .field__hint, .button",
  exemplos: [{ id: "codigo", titulo: "Código por SMS", nota: "autocomplete=\"one-time-code\": o iOS e o Android propõem o código recebido. A ajuda diz a validade e há como pedir outro." }],
  proposito: [
    "<strong>Quando usar:</strong> para introduzir um código enviado por SMS, email ou app de autenticação.",
    "<strong>Quando não usar:</strong> seis inputs separados. Partem o colar, o preenchimento automático e a leitura.",
  ],
  fazerEvitar: [
    ["Um só input com <code>autocomplete=\"one-time-code\"</code>.", "Um input por dígito."],
    ["Dizer a validade e permitir pedir outro código (2.2.1).", "Código que expira sem aviso."],
    ["Enviar quando a pessoa confirma.", "Enviar sozinho no último dígito sem aviso (3.2.2)."],
  ],
  codigoNotas: [
    "<code>inputmode=\"numeric\"</code> mostra o teclado numérico; <code>type=\"text\"</code> evita setas e formatação de número.",
    "Etiqueta visível; se o desenho não a permitir, <code>aria-label=\"Código de 6 dígitos\"</code>.",
    "Letra monoespaçada e espaçamento entre dígitos para facilitar a leitura.",
  ],
  interacao: [["Tab", "Um só tab stop."], ["Colar", "Aceita o código inteiro."], ["Apagar", "Funciona como num campo normal."]],
  anuncio: ["«Código de verificação, editar, Enviámos um código de 6 dígitos por SMS. É válido durante 10 minutos.»"],
  wcag: [
    ["1.3.5 Identificar a finalidade", "AA", "<code>autocomplete=\"one-time-code\"</code>.", "Receber um SMS no telemóvel."],
    ["2.2.1 Tempo ajustável", "A", "Avisar a validade e permitir pedir outro código.", "Ler a ajuda."],
    ["3.2.2 Ao introduzir dados", "A", "Não enviar sozinho sem aviso.", "Escrever 6 dígitos."],
    ["3.3.2 Etiquetas ou instruções", "A", "Etiqueta e ajuda com o formato.", "Rever o ecrã."],
    ["3.3.8 Autenticação acessível (mínimo)", "AA", "Colar e preenchimento automático funcionam.", "Colar o código."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "Limite do campo com pelo menos 3:1 em todos os temas (o resto é testado na ficha «Campo»).", contrasteSc: "1.4.11", foco: false }),
    { grupo: "teclado", nome: "Colar o código", descricao: "Colar o código inteiro funciona.", nivel: "AA", sc: "3.3.8", estado: "manual" },
    { grupo: "teclado", nome: "Não envia sozinho", descricao: "Escrever o último dígito não envia sem aviso.", nivel: "A", sc: "3.2.2", estado: "manual" },
    { grupo: "leitor", nome: "Etiqueta e ajuda lidas", descricao: "O leitor lê a etiqueta e a ajuda.", nivel: "A", sc: "3.3.2", estado: "manual" },
    { grupo: "gerais", nome: "Preenchimento automático", descricao: "No telemóvel, o teclado propõe o código do SMS. Depende do envio do projeto.", nivel: "AA", sc: "1.3.5", estado: "condicional" },
  ],
  resumo: [
    ["Um só input", "Obrigatório", "3.3.8"],
    ["autocomplete one-time-code", "Obrigatório", "1.3.5"],
    ["Avisar a validade e permitir pedir outro", "Obrigatório", "2.2.1"],
    ["Não enviar sozinho sem aviso", "Obrigatório", "3.2.2"],
  ],
  fontes: [["Understanding 3.3.8 Accessible Authentication (Minimum)", "https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma. Um só input; sem células decorativas."],
};
