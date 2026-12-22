// Ficha do Botão: fonte oficial da documentação (migrada da página Doc do Figma, 22 dez. 2026).
// O gerador (scripts/build-docs.mjs) junta este conteúdo com os exemplos, os tokens e o relatório de contraste.
// Texto em HTML simples. Código dentro de <code> já vem escapado aqui.

export default {
  id: "button",
  slug: "botao",
  nome: "Botão",
  nivel: "Átomo",
  estado: "Piloto · em validação",
  revisto: "22 dez. 2026",
  versao: "0.1.0",
  lead: "Lança uma ação na página atual: submeter, abrir um diálogo, expandir ou alternar. É o componente mais reutilizado: um erro aqui repete-se em todo o produto.",

  exemplos: [
    { id: "principal-e-secundario", titulo: "Principal e secundário", nota: "Uma ação principal por ecrã. Em ecrãs estreitos o grupo empilha e os botões ocupam a largura toda." },
    { id: "destrutivo", titulo: "Destrutivo", nota: "Para ações que apagam ou não se podem desfazer. Abre um diálogo de confirmação (aria-haspopup=\"dialog\")." },
    { id: "com-icone", titulo: "Com ícone (descarregar)", nota: "O ícone é decorativo. O texto escondido completa o nome depois do texto visível (2.5.3)." },
    { id: "so-icone", titulo: "Só ícone", nota: "O nome vem do aria-label; o SVG fica escondido dos leitores de ecrã." },
    { id: "alternar", titulo: "Alternar (aria-pressed)", nota: "O estado premido mostra um visto, não só uma mudança de cor (1.4.1)." },
    { id: "expandir", titulo: "Expandir (aria-expanded)", nota: "Mostra e esconde uma zona; o leitor anuncia «recolhido» ou «expandido»." },
    { id: "carga", titulo: "Estado de carga", nota: "Experimente: ative o botão. Fica indisponível sem perder o foco e a região role=\"status\" anuncia «A pagar…» e depois o resultado.", js: true },
    { id: "largura-total", titulo: "Largura total", nota: "Para formulários curtos em ecrãs estreitos." },
    { id: "desativado", titulo: "Desativado", nota: "Só quando a ação não existe. Nunca para obrigar a preencher um formulário." },
  ],

  proposito: [
    "<strong>Quando usar:</strong> para ações (submeter, abrir um diálogo, expandir, alternar).",
    "<strong>Quando usar outra coisa:</strong> se leva a outra página ou âncora, é um link, mesmo com aspeto de botão (<code>&lt;a class=\"button\" href&gt;</code>). Ver «Link».",
    "<strong>Desativado:</strong> só quando a ação não existe. Nunca para obrigar a preencher um formulário: é melhor deixar enviar e mostrar os erros.",
    "<strong>Uma ação principal por ecrã:</strong> as outras usam a variante secundária, para o próximo passo ficar claro.",
    "<strong>Texto:</strong> verbo e objeto, em poucas palavras («Guardar», «Continuar»). Sem «Clique aqui».",
  ],

  fazerEvitar: [
    ["Um botão principal por ecrã ou secção.", "Dois ou mais botões principais lado a lado."],
    ["Texto com verbo: «Guardar alterações».", "«OK», «Clique aqui», «Submeter»."],
    ["<code>&lt;a&gt;</code> com aspeto de botão quando muda de página.", "<code>&lt;button&gt;</code> com <code>location.href</code> para navegar."],
    ["Estado de carga com <code>aria-disabled</code> e região <code>role=\"status\"</code>.", "<code>disabled</code> durante a carga (o foco perde-se)."],
    ["Deixar enviar e mostrar os erros.", "Desativar o botão até o formulário estar completo."],
  ],

  variantes: [
    ["Principal", "<code>.button.button--primary</code>", "A ação principal do ecrã."],
    ["Secundário", "<code>.button</code>", "Ações alternativas. É a variante por defeito."],
    ["Destrutivo", "<code>.button.button--danger</code>", "Eliminar, cancelar um contrato, ações sem volta."],
    ["Só ícone", "<code>.button--icon</code> + <code>aria-label</code>", "Barras de ferramentas com ícones conhecidos."],
    ["Largura total", "<code>.button--full</code>", "Formulários em ecrãs estreitos."],
  ],
  variantesNota: "Não há variantes «terciário», «outline» ou «ghost»: sobrepõem-se às existentes e cada variante multiplica os pares de cor a validar. Acrescentar só com um caso de uso real.",

  estados: [
    ["Normal", "—", "Cores base da variante."],
    ["Hover", "<code>:hover</code>", "Fundo mais escuro (tema claro) ou mais claro (tema escuro)."],
    ["Foco", "<code>:focus-visible</code>", "Anel de 2 px com 2 px de afastamento, sobre o fundo da página."],
    ["Ativo", "<code>:active</code>", "Fundo da variante no estado ativo."],
    ["Premido", "<code>aria-pressed=\"true\"</code>", "Visto antes do texto e fundo de hover."],
    ["Em carga", "<code>aria-disabled=\"true\"</code> + região <code>role=\"status\"</code>", "Indicador decorativo; o botão mantém o foco."],
    ["Desativado", "<code>disabled</code>", "Opacidade reduzida; não recebe foco."],
  ],
  tamanhos: "Um só tamanho: 48 px de altura mínima (token <code>a11y.target.comfortable</code>). Não há «pequeno»: abaixo disto o alvo de toque piora e o piso legal é 24 × 24 px (2.5.8). Com texto maior, o botão cresce.",

  codigoNotas: [
    "<strong>Nome:</strong> o texto visível. Se é ambíguo, completa-se com texto escondido depois do texto visível, para o nome começar pelo que se vê (2.5.3): <code>Ver detalhe&lt;span class=\"visually-hidden\"&gt; da encomenda 1234&lt;/span&gt;</code>.",
    "<strong>Só ícone:</strong> <code>aria-label</code> com a palavra que o texto diria; o SVG com <code>aria-hidden=\"true\"</code> e <code>focusable=\"false\"</code>.",
    "<strong>Tipo:</strong> sempre <code>type=\"button\"</code> quando não submete um formulário.",
    "<strong>Cabeçalhos fixos (2.4.11):</strong> <code>html { scroll-padding-top: var(--altura-cabecalho); }</code> para o botão com foco não ficar tapado.",
  ],

  carga: [
    ["<code>aria-disabled=\"true\"</code>", "No próprio botão, enquanto a ação corre.", "Mantém o botão focável e anuncia «indisponível»; o script impede o segundo envio. Com <code>disabled</code>, o foco perdia-se."],
    ["<code>role=\"status\"</code> (região)", "Sempre: uma região fora do botão com «A pagar…» e, no fim, o resultado.", "Anuncia o estado sem mover o foco (4.1.3 Mensagens de estado)."],
    ["<code>aria-busy=\"true\"</code>", "Só na zona da página que o botão atualiza, e só enquanto muda. Voltar a <code>\"false\"</code> no fim.", "Indica conteúdo a ser modificado. Não serve para anunciar a carga do botão: o suporte dos leitores é irregular."],
    ["<code>aria-busy</code> no botão", "Não usar.", "Não dá informação útil sobre o botão; o anúncio vem da região <code>role=\"status\"</code>."],
  ],

  interacao: [
    ["Tab / Shift + Tab", "Chega ao botão pela ordem do código."],
    ["Enter", "Ativa o botão."],
    ["Espaço", "Ativa o botão (um link ativa-se só com Enter)."],
    ["Em carga", "O botão mantém o foco; nova ativação é ignorada."],
    ["Depois de ativar", "Se abre um diálogo, o foco entra no diálogo; se o fecha, volta ao botão que o abriu; nos outros casos, fica no botão."],
  ],

  anuncio: [
    "«Guardar rascunho, botão».",
    "Com <code>aria-expanded</code>: «Filtros, botão, recolhido» → «expandido».",
    "Com <code>aria-pressed</code>: «Favorito, botão de alternar, não premido».",
    "Só ícone: «Pesquisar, botão».",
    "Em carga: «Pagar, botão, indisponível, A pagar…» e, sem mover o foco, «Pagamento concluído.».",
  ],

  wcag: [
    ["1.1.1 Conteúdo não textual", "A", "Botão só ícone tem nome (<code>aria-label</code>); o ícone é <code>aria-hidden</code>.", "O leitor anuncia o nome, não «imagem»."],
    ["1.4.1 Utilização da cor", "A", "O estado premido não depende só da cor (visto).", "Escala de cinzentos."],
    ["1.4.3 Contraste (mínimo)", "AA", "Texto ≥ 4,5:1 com o fundo do botão em todas as variantes e estados.", "Automático no CI (tabela de cor)."],
    ["1.4.4 Redimensionar texto", "AA", "Com o texto a 200 %, o texto não é cortado; o botão cresce.", "Zoom a 200 %; automático no CI."],
    ["1.4.10 Reflow", "AA", "A 320 CSS px, o texto quebra e o grupo empilha, sem deslocamento horizontal.", "Automático no CI a 320 px."],
    ["1.4.11 Contraste não textual", "AA", "Contorno do secundário ≥ 3:1 face à página; anel de foco ≥ 3:1.", "Automático no CI."],
    ["1.4.12 Espaçamento do texto", "AA", "Sem altura fixa: o texto não se perde com mais espaçamento.", "Bookmarklet de espaçamento; automático no CI."],
    ["2.1.1 Teclado", "A", "Enter e Espaço ativam.", "Usar só o teclado."],
    ["2.4.7 Foco visível", "AA", "Anel em <code>:focus-visible</code>.", "Tab pela página."],
    ["2.4.11 Foco não oculto (mínimo)", "AA", "Elementos fixos não tapam o botão com foco.", "Tab com cabeçalho e rodapé fixos."],
    ["2.5.3 Rótulo no nome", "A", "O nome contém o texto visível, no início.", "Inspetor de acessibilidade."],
    ["2.5.8 Tamanho do alvo (mínimo)", "AA", "Alvo ≥ 24 × 24 px (o DS usa 48 px).", "Automático no CI (pisos)."],
    ["4.1.2 Nome, função, valor", "A", "<code>&lt;button&gt;</code> para ações; estados com <code>aria-pressed</code>, <code>aria-expanded</code>, <code>aria-disabled</code>.", "Leitor anuncia nome, função e estado."],
    ["4.1.3 Mensagens de estado", "AA", "O estado de carga é anunciado em <code>role=\"status\"</code>, sem mover o foco.", "NVDA e VoiceOver durante a carga."],
    ["2.5.5 Tamanho do alvo (melhorado)", "AAA", "Recomendado: 44 × 44 px. Cumprido (48 px).", "Medir no toque."],
  ],

  responsivo: [
    "O botão tem altura mínima, não fixa: cresce com texto maior, mais espaçamento ou quebra de linha.",
    "O texto quebra em vez de sair do ecrã (<code>white-space: normal</code>).",
    "<code>.button-group</code> empilha os botões abaixo de 30 rem (480 px) e cada botão ocupa a largura toda.",
    "O alvo de 48 px mantém-se em todos os tamanhos de ecrã.",
    "<strong>Movimento reduzido:</strong> sem transições nem rotação do indicador de carga.",
    "<strong>Cores forçadas (Windows):</strong> o contorno passa a visível e o foco usa a cor do sistema.",
  ],

  escala: [
    "O tamanho do texto do botão está em <code>rem</code>: segue o tamanho de letra que a pessoa escolheu no navegador ou no sistema.",
    "A altura é mínima (48 px), não fixa: com texto maior o botão cresce e o texto quebra em várias linhas em vez de ser cortado.",
    "O ícone mede <code>1.25em</code>: cresce com o texto.",
    "Isto é diferente do zoom do navegador, que aumenta tudo (texto, espaçamentos e alvos). Os dois têm de funcionar: 1.4.4 (texto a 200 %) e 1.4.10 (reflow a 320 px, o mesmo que zoom a 400 %).",
  ],

  testesGrupos: [
    { id: "gerais", titulo: "Testes gerais", como: "Corridos automaticamente em cada build: o validador mede os tokens e o axe-core analisa as páginas dos exemplos em todos os temas." },
    { id: "escala", titulo: "Testes de ampliação e escala de texto", como: "Automático: reflow a 320 px, texto a 200 % e espaçamento do texto. Manual: zoom do navegador a 200 % e 400 % (Ctrl ou Cmd e +) e tamanho de letra do sistema no máximo." },
    { id: "teclado", titulo: "Testes de teclado", como: "Sem rato: Tab e Shift + Tab para navegar, Enter e Espaço para ativar. Confirmar a ordem, o foco visível e que nada fica tapado." },
    { id: "leitor", titulo: "Testes com leitor de ecrã", como: "NVDA com Firefox ou Chrome (Windows) e VoiceOver com Safari (macOS e iOS). Navegar até ao botão com Tab e com o cursor de leitura; ativar e ouvir o que é anunciado." },
  ],

  testes: [
    { grupo: "gerais", nome: "Contraste do texto", descricao: "O texto tem pelo menos 4,5:1 com o fundo em todas as variantes, estados e temas.", nivel: "AA", sc: "1.4.3", estado: "auto" },
    { grupo: "gerais", nome: "Contraste do contorno e do foco", descricao: "O contorno do secundário e o anel de foco têm pelo menos 3:1 com o fundo da página.", nivel: "AA", sc: "1.4.11", estado: "auto" },
    { grupo: "gerais", nome: "Tamanho do alvo", descricao: "O alvo nunca fica abaixo de 24 × 24 px em nenhum tema (o DS usa 48 px).", nivel: "AA", sc: "2.5.8", estado: "auto" },
    { grupo: "gerais", nome: "Sem erros axe-core", descricao: "Nenhuma violação das regras WCAG 2.2 A e AA do axe-core nos exemplos, em todos os temas.", nivel: "A/AA", sc: "4.1.2", estado: "auto" },
    { grupo: "gerais", nome: "Estado não depende só da cor", descricao: "O estado premido mostra um visto; o desativado e a carga têm outra pista além da cor.", nivel: "A", sc: "1.4.1", estado: "manual" },
    { grupo: "escala", nome: "Reflow a 320 px", descricao: "Sem deslocamento horizontal; os botões em grupo empilham.", nivel: "AA", sc: "1.4.10", estado: "auto" },
    { grupo: "escala", nome: "Texto a 200 %", descricao: "Com o texto a 200 %, o texto dos botões não é cortado.", nivel: "AA", sc: "1.4.4", estado: "auto" },
    { grupo: "escala", nome: "Espaçamento do texto", descricao: "Com mais entrelinha e espaçamento entre letras e palavras, nada se perde.", nivel: "AA", sc: "1.4.12", estado: "auto" },
    { grupo: "escala", nome: "Zoom do navegador a 400 %", descricao: "Com zoom a 400 %, todos os botões continuam visíveis e utilizáveis.", nivel: "AA", sc: "1.4.10", estado: "manual" },
    { grupo: "teclado", nome: "Ordem do foco", descricao: "O botão recebe o foco pela ordem do código.", nivel: "A", sc: "2.4.3", estado: "manual" },
    { grupo: "teclado", nome: "Ativar com o teclado", descricao: "Enter e Espaço ativam o botão.", nivel: "A", sc: "2.1.1", estado: "manual" },
    { grupo: "teclado", nome: "Foco visível", descricao: "O anel de foco aparece ao navegar com o teclado, em todos os temas.", nivel: "AA", sc: "2.4.7", estado: "manual" },
    { grupo: "teclado", nome: "Foco não tapado", descricao: "Cabeçalhos, rodapés ou avisos fixos não tapam o botão com foco. Depende da página do projeto.", nivel: "AA", sc: "2.4.11", estado: "condicional" },
    { grupo: "teclado", nome: "Foco durante a carga", descricao: "Ao ativar «Pagar», o botão mantém o foco e não pode ser ativado outra vez.", nivel: "A", sc: "2.4.3", estado: "manual" },
    { grupo: "leitor", nome: "Nome, função e estado", descricao: "O leitor anuncia o nome, «botão» e o estado (premido, expandido, indisponível).", nivel: "A", sc: "4.1.2", estado: "manual" },
    { grupo: "leitor", nome: "O nome contém o texto visível", descricao: "O nome acessível começa pelo texto que se vê.", nivel: "A", sc: "2.5.3", estado: "manual" },
    { grupo: "leitor", nome: "Ícone decorativo não é lido", descricao: "O SVG não é anunciado; o botão só ícone é anunciado pelo aria-label.", nivel: "A", sc: "1.1.1", estado: "manual" },
    { grupo: "leitor", nome: "Estado de carga anunciado", descricao: "«A pagar…» e o resultado são anunciados sem mover o foco.", nivel: "AA", sc: "4.1.3", estado: "manual" },
    { grupo: "leitor", nome: "Diálogo: foco entra e volta", descricao: "Ao abrir um diálogo, o foco entra nele; ao fechar, volta ao botão. Depende do diálogo do projeto.", nivel: "A", sc: "2.4.3", estado: "condicional" },
  ],

  resumo: [
    ["<code>&lt;button&gt;</code> para ações, <code>&lt;a&gt;</code> para navegar", "Obrigatório", "4.1.2"],
    ["Nome contém o texto visível, no início", "Obrigatório", "2.5.3"],
    ["Só ícone com <code>aria-label</code>", "Obrigatório", "4.1.2 / 1.1.1"],
    ["Enter e Espaço ativam", "Obrigatório", "2.1.1"],
    ["Foco visível e não tapado", "Obrigatório", "2.4.7 / 2.4.11"],
    ["Contraste 4,5:1 texto / 3:1 limites e foco", "Obrigatório", "1.4.3 / 1.4.11"],
    ["Alvo 24 × 24 px", "Obrigatório", "2.5.8"],
    ["Estado de carga anunciado", "Obrigatório", "4.1.3"],
    ["Não desativar para forçar preenchimento", "Boa prática", "—"],
    ["Alvo 44 × 44 px (o DS usa 48)", "Boa prática", "2.5.5 (AAA)"],
  ],

  fontes: [
    ["APG · Button Pattern", "https://www.w3.org/WAI/ARIA/apg/patterns/button/"],
    ["Understanding 2.5.3 Label in Name", "https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html"],
    ["Understanding 2.5.8 Target Size (Minimum)", "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html"],
    ["Understanding 1.4.10 Reflow", "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html"],
    ["Understanding 4.1.3 Status Messages", "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html"],
    ["MDN · aria-busy", "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy"],
    ["GOV.UK Design System · Button", "https://design-system.service.gov.uk/components/button/"],
  ],

  historico: [
    "22 dez. 2026 — Ficha migrada da página Doc do Figma (HandoffWeb_v3) para o Git, que passa a ser a fonte oficial. Acrescentadas variantes, estados, tamanho, tokens, Do's and Don'ts e comportamento responsivo. Contrastes passam a ser medidos automaticamente por tema.",
    "22 dez. 2026 — Decisão do estado de carga: aria-disabled + role=\"status\" sempre; aria-busy só na zona atualizada.",
    "Por validar: anúncios exatos com gravações de NVDA e VoiceOver; versão mobile (fase 2).",
  ],
};
