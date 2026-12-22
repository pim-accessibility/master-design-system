import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "icon", slug: "icone", nome: "Ícone", nivel: "Átomo", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Decorativo por defeito: o significado está no texto do componente que o contém. Só é informativo quando transmite algo que não está escrito.",
  medir: "p, .button",
  exemplos: [
    { id: "decorativo", titulo: "Decorativo (o caso normal)", nota: "O SVG tem aria-hidden=\"true\" e focusable=\"false\". O leitor só lê «Pesquisar, botão»." },
    { id: "informativo", titulo: "Informativo (raro)", nota: "O ícone diz algo que não está escrito: role=\"img\" com aria-label." },
  ],
  proposito: [
    "<strong>Quando usar:</strong> para reforçar visualmente um texto que já existe (botão «Pesquisar» com lupa, alerta com sinal de aviso).",
    "<strong>Ícone sozinho num controlo:</strong> o nome vai para o componente que o contém, não para o ícone. Ver «Botão» (só ícone).",
    "<strong>Ícone com informação que não está no texto:</strong> é uma imagem informativa e precisa de texto alternativo (<code>role=\"img\"</code> + <code>aria-label</code>).",
  ],
  fazerEvitar: [
    ["<code>aria-hidden=\"true\"</code> e <code>focusable=\"false\"</code> em ícones decorativos.", "<code>role=\"img\"</code> ou <code>&lt;title&gt;</code> num ícone decorativo (o leitor lê o nome duas vezes)."],
    ["<code>fill: currentColor</code>, para herdar a cor do texto e funcionar em alto contraste.", "Cor fixa no SVG."],
    ["Tamanho em <code>em</code>, para crescer com o texto.", "Tamanho em px fixo."],
    ["Texto ao lado do ícone.", "Ícone como única forma de dar informação."],
  ],
  variantes: [
    ["Decorativo", "<code>.icon</code> + <code>aria-hidden=\"true\"</code>", "Quase sempre."],
    ["Informativo", "<code>.icon</code> + <code>role=\"img\" aria-label</code>", "Quando o ícone diz algo que não está escrito."],
    ["Atenuado", "<code>.icon.icon--muted</code>", "Ícones secundários (cor atenuada, ainda ≥ 3:1)."],
  ],
  tamanhos: "1,5 em: o ícone acompanha o tamanho do texto à volta.",
  codigoNotas: [
    "<strong>Decorativo:</strong> <code>aria-hidden=\"true\"</code> retira o SVG da árvore de acessibilidade; <code>focusable=\"false\"</code> evita que versões antigas do Edge e do IE o ponham na ordem de tabulação.",
    "<strong>Informativo:</strong> <code>&lt;svg role=\"img\" aria-label=\"Atenção\"&gt;</code>.",
    "<strong>Cor:</strong> <code>fill: currentColor</code>; em cores forçadas segue a cor do sistema.",
  ],
  interacao: [["Tab", "Não para no ícone: sem foco nem interação próprios. A interação é do componente que o contém."]],
  anuncio: ["Decorativo: nada. O leitor lê só o texto do componente («Pesquisar, botão»).", "Informativo: «Atenção, imagem»."],
  wcag: [
    ["1.1.1 Conteúdo não textual", "A", "Decorativo escondido (aria-hidden); informativo com texto alternativo.", "Leitor de ecrã com setas: não para no decorativo."],
    ["1.4.1 Utilização da cor", "A", "O ícone nunca é a única forma de dar informação; a cor do ícone também não.", "Escala de cinzentos."],
    ["1.4.11 Contraste não textual", "AA", "Se o ícone é a única forma de identificar um controlo, ≥ 3:1 com o fundo.", "Automático no CI."],
    ["4.1.2 Nome, função, valor", "A", "O nome está no componente que contém o ícone.", "Inspetor de acessibilidade."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "A cor do ícone tem pelo menos 3:1 com o fundo, em todos os temas.", contrasteSc: "1.4.11", foco: false }),
    { grupo: "leitor", nome: "O ícone decorativo não é lido", descricao: "Com as setas, o leitor não para no SVG.", nivel: "A", sc: "1.1.1", estado: "manual" },
    { grupo: "leitor", nome: "O ícone informativo é lido", descricao: "O leitor anuncia «Atenção, imagem».", nivel: "A", sc: "1.1.1", estado: "manual" },
    { grupo: "teclado", nome: "Não recebe foco", descricao: "Tab percorre a página sem parar no ícone.", nivel: "A", sc: "2.4.3", estado: "manual" },
    { grupo: "gerais", nome: "Visível em alto contraste", descricao: "Em contraste elevado do Windows, o ícone continua visível.", nivel: "AA", sc: "1.4.11", estado: "manual" },
  ],
  resumo: [
    ["<code>aria-hidden=\"true\"</code> em ícones decorativos", "Obrigatório", "1.1.1"],
    ["Texto alternativo em ícones informativos", "Obrigatório", "1.1.1"],
    ["<code>focusable=\"false\"</code> no SVG", "Boa prática", "—"],
    ["Contraste 3:1 quando o ícone identifica o controlo", "Obrigatório", "1.4.11"],
    ["O nome está no componente que contém o ícone", "Obrigatório", "4.1.2"],
  ],
  fontes: [
    ["Understanding 1.1.1 Non-text Content", "https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html"],
    ["W3C · Decorative images", "https://www.w3.org/WAI/tutorials/images/decorative/"],
  ],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma. Decisão: decorativo por defeito."],
};
