import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "badge", slug: "insignia", nome: "Insígnia", nivel: "Átomo", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Etiqueta curta que marca o estado ou a condição de um item: novo, disponível, esgotado.",
  medir: ".badge",
  exemplos: [
    { id: "variantes", titulo: "Variantes", nota: "A palavra diz o estado; a cor só reforça. «Novo» tem contexto extra escondido («produto»)." },
  ],
  escala: { exemplo: "variantes", texto: ["O texto está em rem e a insígnia cresce com ele; se não couber, quebra linha em vez de cortar."] },
  proposito: [
    "<strong>Quando usar:</strong> para marcar um estado ou uma condição de um item (oferta, nível, disponível, esgotado).",
    "<strong>Quando usar outra coisa:</strong> se o utilizador pode clicar para filtrar, é um «Chip de filtro». Se o estado muda enquanto a pessoa está na página e ela precisa de saber, é uma mensagem de estado («Alerta» ou «Toast»).",
  ],
  fazerEvitar: [
    ["«Esgotado» em texto.", "Só um ponto vermelho."],
    ["Junto do item a que se refere, na ordem do código.", "Posicionada longe do item, só visualmente."],
    ["Texto estático, sem foco.", "Insígnia clicável (use «Chip de filtro»)."],
  ],
  variantes: [
    ["Neutra", "<code>.badge</code>", "Estados sem conotação (Novo)."],
    ["Sucesso", "<code>.badge--success</code>", "Disponível, concluído."],
    ["Aviso", "<code>.badge--warning</code>", "Últimas unidades, pendente."],
    ["Perigo", "<code>.badge--danger</code>", "Esgotado, em atraso."],
    ["Informação", "<code>.badge--info</code>", "Em breve, beta."],
  ],
  codigoNotas: [
    "Um <code>&lt;span&gt;</code> com texto. Não precisa de ARIA.",
    "A borda da cor do texto mantém a forma visível em cores forçadas.",
    "Contexto extra para leitores de ecrã com texto escondido: <code>Novo&lt;span class=\"visually-hidden\"&gt; produto&lt;/span&gt;</code>.",
  ],
  interacao: [["Tab", "Não recebe foco."]],
  anuncio: ["Lida como texto normal, na ordem do conteúdo: «Esgotado»."],
  wcag: [
    ["1.3.1 Informação e relações", "A", "Fica junto do item a que se refere, na ordem do código.", "Ler com o leitor de ecrã."],
    ["1.4.1 Utilização da cor", "A", "O estado está no texto, não só na cor.", "Escala de cinzentos."],
    ["1.4.3 Contraste (mínimo)", "AA", "Texto ≥ 4,5:1 sobre o fundo de cada variante.", "Automático no CI."],
    ["1.4.4 Redimensionar texto", "AA", "Com o texto a 200 %, cresce e não corta.", "Automático no CI."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "O texto tem pelo menos 4,5:1 com o fundo de cada variante, em todos os temas.", foco: false }),
    { grupo: "gerais", nome: "Sentido sem cor", descricao: "Em escala de cinzentos, o estado continua claro pelo texto.", nivel: "A", sc: "1.4.1", estado: "manual" },
    { grupo: "teclado", nome: "Não recebe foco", descricao: "Tab não para na insígnia.", nivel: "A", sc: "2.4.3", estado: "manual" },
    { grupo: "leitor", nome: "Lida junto do item", descricao: "O leitor lê a insígnia logo a seguir ao item a que se refere. Depende da página do projeto.", nivel: "A", sc: "1.3.1", estado: "condicional" },
  ],
  resumo: [
    ["O estado está no texto, não só na cor", "Obrigatório", "1.4.1"],
    ["Contraste 4,5:1", "Obrigatório", "1.4.3"],
    ["Sem função nem foco", "Boa prática", "—"],
  ],
  fontes: [["Understanding 1.4.1 Use of Color", "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma. Cores das cinco variantes medidas automaticamente."],
};
