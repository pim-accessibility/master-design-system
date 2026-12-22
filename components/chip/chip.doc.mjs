import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "chip", slug: "chip-de-filtro", nome: "Chip de filtro", nivel: "Molécula", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Botões alternados que aplicam filtros logo, sem «Aplicar».",
  medir: ".chip, #resultados",
  exemplos: [{ id: "filtros", titulo: "Filtrar por categoria", nota: "Cada chip é um <button aria-pressed>. O total é anunciado numa região aria-live que já existe na página." }],
  escala: { exemplo: "filtros", texto: ["Os chips quebram para a linha seguinte quando o texto cresce."] },
  proposito: [
    "<strong>Quando usar:</strong> filtros rápidos que se aplicam logo.",
    "<strong>Quando usar outra coisa:</strong> filtros que só contam ao enviar: caixas de verificação. Etiqueta sem ação: «Insígnia».",
    "Se só um pode estar ativo, usar radios com aspeto de chip.",
  ],
  fazerEvitar: [
    ["Nome fixo; o estado vem de aria-pressed.", "Mudar o texto para «Livros (ativo)»."],
    ["Região aria-live presente desde o carregamento.", "Criar a região só quando muda (não é anunciada)."],
    ["Premido com visto e fundo.", "Premido só com mudança de cor."],
  ],
  estados: [["Não premido", "aria-pressed=\"false\"", "Borda de 2 px."], ["Premido", "aria-pressed=\"true\"", "Fundo cheio e visto."], ["Foco", ":focus-visible", "Anel de 2 px."]],
  tamanhos: "44 px de altura mínima.",
  codigoNotas: ["Grupo com nome: <code>role=\"group\" aria-label=\"Filtrar por categoria\"</code>.", "Cada chip é um <code>&lt;button aria-pressed&gt;</code>.", "O número de resultados numa região <code>aria-live=\"polite\"</code>."],
  interacao: [["Tab", "Cada chip é um tab stop."], ["Enter / Espaço", "Alternam o chip."], ["Depois de filtrar", "O foco fica no chip; a lista atualiza sem mover o foco."]],
  anuncio: ["«Filtrar por categoria, agrupamento · Música 8, botão de alternar, não premido» → «premido» → «20 resultados»."],
  wcag: [
    ["1.4.1 Utilização da cor", "A", "Premido com visto, não só cor.", "Escala de cinzentos."],
    ["1.4.3 Contraste (mínimo)", "AA", "Texto ≥ 4,5:1 nos dois estados.", "Automático no CI."],
    ["1.4.11 Contraste não textual", "AA", "Borda e fundo premido ≥ 3:1.", "Automático no CI."],
    ["4.1.2 Nome, função, valor", "A", "aria-pressed.", "Leitor de ecrã."],
    ["4.1.3 Mensagens de estado", "AA", "Número de resultados anunciado.", "Alternar e ouvir."],
    ["2.5.8 Tamanho do alvo (mínimo)", "AA", "44 px de altura.", "Automático no CI (pisos)."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "Texto com pelo menos 4,5:1 nos dois estados; borda e fundo premido com pelo menos 3:1, em todos os temas.", alvo: true }),
    { grupo: "gerais", nome: "Estado sem cor", descricao: "Premido mostra um visto.", nivel: "A", sc: "1.4.1", estado: "manual" },
    { grupo: "teclado", nome: "Enter e Espaço alternam", descricao: "O foco fica no chip.", nivel: "A", sc: "2.1.1", estado: "manual" },
    { grupo: "leitor", nome: "Estado anunciado", descricao: "«botão de alternar, premido».", nivel: "A", sc: "4.1.2", estado: "manual" },
    { grupo: "leitor", nome: "Resultados anunciados", descricao: "O novo total é lido sem mover o foco.", nivel: "AA", sc: "4.1.3", estado: "manual" },
  ],
  resumo: [["<code>&lt;button aria-pressed&gt;</code>", "Obrigatório", "4.1.2"], ["Premido não só por cor", "Obrigatório", "1.4.1"], ["Resultados anunciados", "Obrigatório", "4.1.3"], ["Grupo com nome", "Boa prática", "1.3.1"]],
  fontes: [["APG · Button (toggle)", "https://www.w3.org/WAI/ARIA/apg/patterns/button/"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma."],
};
