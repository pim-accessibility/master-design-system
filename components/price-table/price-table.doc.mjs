import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "price-table", slug: "tabela-de-preco", nome: "Tabela de preço", nivel: "Molécula", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Detalhe do preço (linhas, descontos, total) como tabela de duas colunas.",
  medir: ".price-table th, .price-table td",
  exemplos: [{ id: "detalhe", titulo: "Resumo de compra", nota: "Cada linha tem <th scope=\"row\">; o desconto tem sinal menos em texto; o total está no <tfoot>." }],
  proposito: ["<strong>Quando usar:</strong> para mostrar como se chega a um total (resumo de compra, fatura).", "<strong>Quando usar outra coisa:</strong> um só preço: texto simples."],
  fazerEvitar: [["Desconto com «−» em texto.", "Desconto só a verde."], ["Total por peso.", "Total só por cor."]],
  codigoNotas: ["<code>&lt;th scope=\"row\"&gt;</code> em cada linha: o leitor diz o conceito antes do valor.", "<code>&lt;caption&gt;</code> dá nome à tabela (pode ficar escondido se houver título visível)."],
  interacao: [["Leitor de ecrã", "Navegação de tabela (Ctrl + Alt + setas no NVDA)."]],
  anuncio: ["«Detalhe do preço, tabela com 4 linhas e 2 colunas · 2 unidades × 25,00 €, 50,00 € … Total, 45,00 €»."],
  wcag: [
    ["1.3.1 Informação e relações", "A", "<code>&lt;table&gt;</code> com th scope e caption.", "Inspetor de acessibilidade."],
    ["1.3.2 Sequência com significado", "A", "Conceito → valor.", "Ler com o leitor."],
    ["1.4.1 Utilização da cor", "A", "Sinal menos em texto.", "Escala de cinzentos."],
    ["1.4.3 Contraste (mínimo)", "AA", "Todas as linhas ≥ 4,5:1.", "Automático no CI."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "Linhas, desconto e total com pelo menos 4,5:1 em todos os temas.", foco: false }),
    { grupo: "leitor", nome: "Cabeçalho de linha lido", descricao: "NVDA, Ctrl + Alt + seta direita: lê o conceito com o valor.", nivel: "A", sc: "1.3.1", estado: "manual" },
    { grupo: "gerais", nome: "Desconto sem cor", descricao: "O sinal menos em texto está presente.", nivel: "A", sc: "1.4.1", estado: "manual" },
  ],
  resumo: [["<code>&lt;table&gt;</code> com <code>&lt;th scope=\"row\"&gt;</code>", "Obrigatório", "1.3.1"], ["Ordem conceito → valor", "Obrigatório", "1.3.2"], ["Sinal menos em texto", "Boa prática", "1.4.1"], ["<code>&lt;caption&gt;</code>", "Boa prática", "—"]],
  fontes: [["W3C · Tables tutorial", "https://www.w3.org/WAI/tutorials/tables/"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma."],
};
