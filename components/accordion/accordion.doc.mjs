import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "accordion", slug: "acordeao", nome: "Acordeão", nivel: "Molécula", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Secções que abrem e fecham, com o botão dentro de um título para aparecerem na navegação por cabeçalhos.",
  medir: ".accordion__heading button",
  exemplos: [{ id: "perguntas", titulo: "Perguntas frequentes", nota: "O botão está dentro de <h3>; aria-expanded diz se está aberto. A seta é decorativa." }],
  escala: { exemplo: "perguntas", texto: ["O título quebra em várias linhas e a seta acompanha o tamanho do texto."] },
  proposito: [
    "<strong>Quando usar:</strong> perguntas frequentes, detalhes opcionais, conteúdo longo em que a pessoa procura uma parte.",
    "<strong>Quando não usar:</strong> se quase todos precisam de ler tudo, deixar aberto. Vistas paralelas: «Tabs».",
    "<code>&lt;details&gt;</code> serve para casos simples, mas o summary não pode estar dentro de um título.",
  ],
  fazerEvitar: [
    ["Botão dentro do título.", "Título dentro do botão ou div clicável."],
    ["Nível do título pela hierarquia da página.", "Sempre h3, mesmo fora de ordem."],
    ["<code>hidden=\"until-found\"</code> se for preciso pesquisar texto fechado.", "Conteúdo essencial escondido."],
  ],
  codigoNotas: [
    "<code>&lt;h3&gt;&lt;button aria-expanded aria-controls&gt;</code>.",
    "Painel com <code>role=\"region\"</code> e aria-labelledby; tirar o role quando há mais de seis painéis abertos ao mesmo tempo (APG).",
    "Com <code>hidden</code>, o Ctrl+F não encontra texto fechado; <code>hidden=\"until-found\"</code> resolve em navegadores Chromium.",
  ],
  interacao: [["Tab", "Percorre os títulos; o painel aberto entra na ordem."], ["Enter / Espaço", "Abrem e fecham. O foco fica no título."]],
  anuncio: ["«Como posso alterar a minha morada?, botão, recolhido, título nível 3» → «expandido»."],
  wcag: [
    ["1.3.1 Informação e relações", "A", "Botão dentro de título; painel ligado.", "Lista de cabeçalhos."],
    ["1.4.3 Contraste (mínimo)", "AA", "Texto ≥ 4,5:1.", "Automático no CI."],
    ["1.4.11 Contraste não textual", "AA", "Seta e foco ≥ 3:1.", "Automático no CI."],
    ["2.1.1 Teclado", "A", "Enter e Espaço.", "Só teclado."],
    ["4.1.2 Nome, função, valor", "A", "aria-expanded atualizado.", "Leitor de ecrã."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "Texto com pelo menos 4,5:1; seta com pelo menos 3:1, em todos os temas.", alvo: true }),
    { grupo: "teclado", nome: "Abrir e fechar", descricao: "Enter e Espaço; o foco fica no título.", nivel: "A", sc: "2.1.1", estado: "manual" },
    { grupo: "leitor", nome: "Na lista de cabeçalhos", descricao: "Os itens aparecem na navegação por cabeçalhos.", nivel: "A", sc: "1.3.1", estado: "manual" },
    { grupo: "leitor", nome: "Estado anunciado", descricao: "«recolhido» / «expandido».", nivel: "A", sc: "4.1.2", estado: "manual" },
  ],
  resumo: [["Botão dentro de título", "Obrigatório", "1.3.1"], ["aria-expanded", "Obrigatório", "4.1.2"], ["Teclado: Enter e Espaço", "Obrigatório", "2.1.1"], ["Seta decorativa", "Boa prática", "1.1.1"]],
  fontes: [["APG · Accordion Pattern", "https://www.w3.org/WAI/ARIA/apg/patterns/accordion/"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma."],
};
