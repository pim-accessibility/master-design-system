// Peças comuns das fichas: grupos de testes e testes automáticos que correm em todos os componentes.

export const GRUPOS = [
  { id: "gerais", titulo: "Testes gerais", como: "Corridos automaticamente em cada build: o validador mede os tokens e o axe-core analisa as páginas dos exemplos em todos os temas." },
  { id: "escala", titulo: "Testes de ampliação e escala de texto", como: "Automático: reflow a 320 px, texto a 200 % e espaçamento do texto. Manual: zoom do navegador a 200 % e 400 % (Ctrl ou Cmd e +) e tamanho de letra do sistema no máximo." },
  { id: "teclado", titulo: "Testes de teclado", como: "Sem rato: Tab e Shift + Tab para navegar; Enter, Espaço e setas conforme o componente. Confirmar a ordem, o foco visível e que nada fica tapado." },
  { id: "leitor", titulo: "Testes com leitor de ecrã", como: "NVDA com Firefox ou Chrome (Windows) e VoiceOver com Safari (macOS e iOS). Navegar com Tab e com o cursor de leitura e ouvir o que é anunciado." },
];

/** Testes automáticos comuns. `contraste` descreve os pares medidos; `alvo` só se o componente tiver alvo de toque. */
export function testesAutomaticos({ contraste, contrasteSc = "1.4.3", contrasteNivel = "AA", alvo = false, foco = true }) {
  return [
    { grupo: "gerais", nome: "Contraste", descricao: contraste, nivel: contrasteNivel, sc: contrasteSc, estado: "auto" },
    ...(foco ? [{ grupo: "gerais", nome: "Contraste do foco", descricao: "O anel de foco tem pelo menos 3:1 com o fundo da página, em todos os temas.", nivel: "AA", sc: "1.4.11", estado: "auto" }] : []),
    ...(alvo ? [{ grupo: "gerais", nome: "Tamanho do alvo", descricao: "O alvo nunca fica abaixo de 24 × 24 px em nenhum tema.", nivel: "AA", sc: "2.5.8", estado: "auto" }] : []),
    { grupo: "gerais", nome: "Sem erros axe-core", descricao: "Nenhuma violação das regras WCAG 2.2 A e AA do axe-core nos exemplos, em todos os temas.", nivel: "A/AA", sc: "4.1.2", estado: "auto" },
    { grupo: "escala", nome: "Reflow a 320 px", descricao: "Sem deslocamento horizontal a 320 px.", nivel: "AA", sc: "1.4.10", estado: "auto" },
    { grupo: "escala", nome: "Texto a 200 %", descricao: "Com o texto a 200 %, nenhum texto é cortado.", nivel: "AA", sc: "1.4.4", estado: "auto" },
    { grupo: "escala", nome: "Espaçamento do texto", descricao: "Com mais entrelinha e espaçamento entre letras e palavras, nada se perde.", nivel: "AA", sc: "1.4.12", estado: "auto" },
    { grupo: "escala", nome: "Zoom do navegador a 400 %", descricao: "Com zoom a 400 %, o componente continua visível e utilizável.", nivel: "AA", sc: "1.4.10", estado: "manual" },
  ];
}
