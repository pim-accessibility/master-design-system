import { GRUPOS, testesAutomaticos } from "../../scripts/lib/testes.mjs";

export default {
  id: "alert", slug: "alerta", nome: "Alerta", nivel: "Molécula", estado: "Em validação", revisto: "22 dez. 2026", versao: "0.1.0",
  lead: "Mensagem destacada dentro da página: erro, sucesso, aviso ou informação. O rol depende do tipo e de quando aparece.",
  medir: ".alert p, .button",
  exemplos: [
    { id: "erro", titulo: "Erro depois de uma ação", nota: "Prima «Pagar»: o erro é inserido num contentor role=\"alert\" que já existe vazio, e é anunciado logo." },
    { id: "tipos", titulo: "Sucesso, aviso e informação", nota: "O tipo diz-se em palavra («Sucesso:») e ícone; a cor só reforça." },
  ],
  escala: { exemplo: "tipos", texto: ["O texto quebra linha e o ícone acompanha o tamanho do texto."] },
  proposito: ["<strong>Quando usar:</strong> mensagem que fica na página e que a pessoa precisa de ler.", "<strong>Quando usar outra coisa:</strong> confirmação rápida que desaparece: «Toast». Vários erros de formulário: «Resumo de erros». Pergunta que bloqueia: diálogo."],
  fazerEvitar: [["Contentor role=\"alert\" presente desde o carregamento.", "Criar o elemento com role=\"alert\" já com texto (alguns leitores não anunciam)."], ["Tipo em palavra e ícone.", "Tipo só pela cor."], ["Não mover o foco.", "Mover o foco para o alerta (exceto erros que bloqueiam o envio)."]],
  tabelasExtra: [{ titulo: "Rol por tipo", cabecalho: ["Tipo", "Rol", "Quando é lido"], linhas: [["Erro que bloqueia", "<code>role=\"alert\"</code>", "Logo, interrompe"], ["Sucesso depois de uma ação", "<code>role=\"status\"</code>", "Quando o leitor termina o que está a dizer"], ["Informação fixa", "nenhum (ou <code>role=\"note\"</code>)", "Na ordem de leitura"]] }],
  codigoNotas: ["Um role=\"alert\" ou \"status\" só é anunciado se o conteúdo mudar depois de a página carregar: inserir o texto num contentor que já existe.", "O ícone é decorativo (aria-hidden); o tipo está no texto."],
  interacao: [["Tab", "Sem foco próprio. Botões ou links dentro são tab stops normais."]],
  anuncio: ["Erro: «Erro: não foi possível concluir o pagamento…», logo ao aparecer."],
  wcag: [
    ["1.4.1 Utilização da cor", "A", "Tipo por palavra e ícone.", "Escala de cinzentos."],
    ["1.4.3 Contraste (mínimo)", "AA", "Texto ≥ 4,5:1 sobre o fundo de cada tipo.", "Automático no CI."],
    ["1.4.11 Contraste não textual", "AA", "Barra lateral ≥ 3:1.", "Automático no CI."],
    ["3.3.1 Identificação do erro", "A", "Erro descrito em texto.", "Provocar o erro."],
    ["4.1.3 Mensagens de estado", "AA", "Anunciadas sem foco, com o rol certo.", "Leitor de ecrã."],
  ],
  testesGrupos: GRUPOS,
  testes: [
    ...testesAutomaticos({ contraste: "Texto com pelo menos 4,5:1 sobre o fundo de cada tipo; barra lateral com pelo menos 3:1, em todos os temas.", foco: false }),
    { grupo: "gerais", nome: "Tipo sem cor", descricao: "Em escala de cinzentos, o tipo lê-se pela palavra e pelo ícone.", nivel: "A", sc: "1.4.1", estado: "manual" },
    { grupo: "leitor", nome: "Erro anunciado ao aparecer", descricao: "Prima «Pagar»: o erro é lido sem mover o foco.", nivel: "AA", sc: "4.1.3", estado: "manual" },
  ],
  resumo: [["Mensagens de estado anunciadas sem foco", "Obrigatório", "4.1.3"], ["Rol certo para o tipo", "Boa prática", "—"], ["Tipo não só por cor", "Obrigatório", "1.4.1"], ["Erro descrito em texto", "Obrigatório", "3.3.1"]],
  fontes: [["APG · Alert Pattern", "https://www.w3.org/WAI/ARIA/apg/patterns/alert/"], ["Understanding 4.1.3 Status Messages", "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html"]],
  historico: ["22 dez. 2026 — Ficha migrada da página Doc do Figma."],
};
