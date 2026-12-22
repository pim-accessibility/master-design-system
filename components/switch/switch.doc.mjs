import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "switch", slug: "interruptor", nome: "Interruptor", nivel: "Átomo", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Liga ou desliga uma definição com efeito imediato, sem botão «Guardar».",
  medir: ".switch label",
  exemplos: [
    { id: "interruptor", titulo: "Interruptor", nota: "<input type=\"checkbox\" role=\"switch\">: o leitor diz «ligado» ou «desligado». Ligado mostra um visto, não só cor." },
    { id: "com-anuncio", titulo: "Com efeito noutra parte da página", nota: "O total muda e a mudança é anunciada numa região aria-live=\"polite\"." },
  ],
  escala: { exemplo: "interruptor", texto: ["A etiqueta está em rem e quebra linha; o interruptor mantém 48 × 24 px e fica alinhado ao centro."] },
  proposito: [
    "<strong>Quando usar:</strong> definições que têm efeito logo, sem «Guardar» («Notificações», «Modo escuro»).",
    "<strong>Quando usar outra coisa:</strong> se a escolha só conta ao enviar um formulário, use uma caixa de verificação («Checkbox e Radio»).",
    "<strong>Texto:</strong> diz o que ativa, não o estado («Notificações por email», não «Notificações ativadas»).",
  ],
  fazerEvitar: [
    ["Efeito imediato.", "Interruptor num formulário com botão «Enviar»."],
    ["Etiqueta que diz o que ativa.", "Etiqueta que diz o estado («Ativado»)."],
    ["Anunciar mudanças noutra parte da página (aria-live).", "Mudar um total sem anunciar."],
  ],
  estados: [
    ["Desligado", "—", "Pista atenuada, círculo à esquerda."],
    ["Ligado", "<code>:checked</code>", "Pista de cor, círculo à direita com visto."],
    ["Foco", "<code>:focus-visible</code>", "Anel de 2 px à volta da pista."],
  ],
  tamanhos: "48 × 24 px (alvo de 24 px de altura, 2.5.8); a linha tem 48 px de altura mínima.",
  codigoNotas: [
    "<strong>Input nativo:</strong> <code>&lt;input type=\"checkbox\" role=\"switch\"&gt;</code>; o estado vem de checked, sem aria-checked.",
    "<strong>Etiqueta:</strong> <code>&lt;label for&gt;</code> antes do input, para a ordem de leitura seguir a visual.",
    "<strong>Alternativa:</strong> <code>&lt;button role=\"switch\" aria-checked&gt;</code> só se não for possível usar o input (exige gerir o teclado).",
    "<strong>Movimento reduzido:</strong> o círculo muda de lado sem deslizar.",
  ],
  interacao: [
    ["Tab", "Chega ao interruptor."],
    ["Espaço", "Alterna. Com <code>&lt;button role=\"switch\"&gt;</code>, Enter também alterna."],
    ["Clique na etiqueta", "Alterna."],
  ],
  anuncio: ["«Notificações por email, interruptor, ligado»."],
  wcag: [
    ["1.4.1 Utilização da cor", "A", "Estado distinguível sem cor (posição do círculo e visto).", "Escala de cinzentos."],
    ["1.4.11 Contraste não textual", "AA", "Pista e círculo ≥ 3:1 nos dois estados; foco ≥ 3:1.", "Automático no CI."],
    ["2.1.1 Teclado", "A", "Espaço alterna.", "Só teclado."],
    ["2.4.7 Foco visível", "AA", "Anel à volta da pista.", "Tab."],
    ["2.5.8 Tamanho do alvo (mínimo)", "AA", "Alvo ≥ 24 × 24 px.", "Automático no CI (pisos)."],
    ["4.1.2 Nome, função, valor", "A", "Função «interruptor» e estado ligado/desligado.", "Leitor anuncia."],
    ["4.1.3 Mensagens de estado", "AA", "Se muda outro dado, anunciar em aria-live=\"polite\".", "Alternar e ouvir."],
    ["2.3.3 Animação de interações", "AAA", "Recomendado: sem animação com movimento reduzido. Cumprido.", "Ativar movimento reduzido."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "Pista e círculo com pelo menos 3:1 nos dois estados; etiqueta com pelo menos 4,5:1, em todos os temas.", contrasteSc: "1.4.11", alvo: true }),
    { grupo: "gerais", nome: "Estado sem cor", descricao: "Ligado distingue-se pela posição do círculo e pelo visto.", nivel: "A", sc: "1.4.1", estado: "manual" },
    { grupo: "teclado", nome: "Espaço alterna", descricao: "Espaço liga e desliga.", nivel: "A", sc: "2.1.1", estado: "manual" },
    { grupo: "leitor", nome: "Função e estado", descricao: "«interruptor, ligado / desligado».", nivel: "A", sc: "4.1.2", estado: "manual" },
    { grupo: "leitor", nome: "Efeito anunciado", descricao: "No exemplo do IVA, o novo total é anunciado.", nivel: "AA", sc: "4.1.3", estado: "manual" },
  ],
  resumo: [
    ["Input nativo com role=\"switch\" e etiqueta", "Obrigatório", "4.1.2"],
    ["Teclado: Espaço", "Obrigatório", "2.1.1"],
    ["Estado não só por cor", "Obrigatório", "1.4.1"],
    ["Contraste 3:1", "Obrigatório", "1.4.11"],
    ["Sem animação com movimento reduzido", "Boa prática", "2.3.3 (AAA)"],
    ["Texto diz o que ativa", "Boa prática", "—"],
  ],
  fontes: [["APG · Switch Pattern", "https://www.w3.org/WAI/ARIA/apg/patterns/switch/"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma. Etiqueta passou para antes do input (ordem de leitura = ordem visual)."],
};
