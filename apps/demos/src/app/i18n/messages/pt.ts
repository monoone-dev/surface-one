import type { Messages } from "./en";

export const pt: Messages = {
  meta: {
    siteName: "SurfaceOne",
    tagline: "Componentes calmos e acessíveis para Angular, Vue e React",
    description:
      "SurfaceOne é um design system acessível para Angular, Vue / Nuxt e React / Next.js: mais de 70 famílias de componentes, design tokens independentes de framework, seis skins nos modos claro e escuro, e fontes com cobertura completa de latin-ext.",
  },
  a11y: {
    skipToContent: "Pular para o conteúdo",
    mainNav: "Principal",
    sectionNav: "Seção",
    breadcrumb: "Trilha de navegação",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    language: "Idioma",
    colorMode: "Modo de cor",
    externalLink: "(abre em uma nova aba)",
    copyCode: "Copiar código",
    codeSample: "Código {lang}",
    copied: "Copiado",
    onThisPage: "Nesta página",
    preview: "Pré-visualização ao vivo",
  },
  nav: {
    home: "Início",
    components: "Componentes",
    guide: "Guia",
    theme: "Tema",
    templates: "Templates",
    changelog: "Changelog",
    storybook: "Storybook",
    github: "GitHub",
  },
  colorMode: {
    system: "Sistema",
    light: "Claro",
    dark: "Escuro",
  },
  footer: {
    madeBy: "Feito pela {brand}.",
    license: "Publicado sob a licença MIT.",
    resources: "Recursos",
    project: "Projeto",
    changelog: "Changelog",
    contributing: "Como contribuir",
  },
  home: {
    title: "SurfaceOne — design system para Angular, Vue e React",
    eyebrow: "Agora também com React e Next.js",
    heading: "Crie interfaces tranquilas e acessíveis com SurfaceOne",
    lead: "Componentes baseados em signals para Angular, Vue / Nuxt e React / Next.js, design tokens independentes de framework e seis skins cuidadosamente ajustados em claro e escuro — acessíveis por padrão e prontos para qualquer app.",
    getStarted: "Começar",
    browseComponents: "Ver componentes",
    openStorybook: "Abrir o Storybook",
    installLabel: "Instalação",
    stats: {
      components: "famílias de componentes",
      symbols: "componentes e diretivas",
      skins: "skins × claro/escuro",
      locales: "idiomas da documentação",
    },
    featuresTitle: "Tudo o que a interface de um produto precisa",
    features: {
      tokens: {
        title: "Tokens em primeiro lugar",
        body: "Cada cor, raio, espaçamento e sombra é uma propriedade personalizada CSS. Os componentes leem tokens, nunca valores fixos.",
      },
      skins: {
        title: "Seis skins, dois modos",
        body: "Surface, Linen, Studio, Paper, Minimalist e Neumorphism redeclaram os mesmos tokens. Claro, escuro ou sistema — alternados com um único atributo.",
      },
      a11y: {
        title: "Acessível por padrão",
        body: "Botões de verdade, padrões ARIA das práticas WAI-ARIA, foco visível, movimento reduzido e contraste AA.",
      },
      signals: {
        title: "Signals e zoneless",
        body: "Standalone, OnPush, inputs e models com signals. Funciona com Angular zoneless e renderização no servidor.",
      },
      fonts: {
        title: "latin-ext em todo lugar",
        body: "Toda fonte incluída traz os subconjuntos latin e latin-ext, então ą, ł, ő, ř e ș nunca trocam de fonte no meio da palavra.",
      },
      frameworks: {
        title: "Um sistema, três frameworks",
        body: "Os tokens ficam em um pacote independente de framework. Angular, Vue / Nuxt e React / Next.js renderizam o mesmo markup sobre a mesma base.",
      },
    },
    showcaseTitle: "Uma amostra dos componentes",
    showcaseLead:
      "Tudo abaixo é o pacote real, renderizado ao vivo com o tema que você escolheu.",
    ctaTitle: "Entregue sua próxima tela com SurfaceOne",
    ctaBody: "Instale o pacote, carregue os tokens e comece a compor.",
    frameworks: {
      label: "Framework",
      angular: "Angular",
      vue: "Vue / Nuxt",
      react: "React / Next.js",
      installStep: "Instalar",
      setupAngular: "Carregue os estilos no angular.json",
      setupVue: "Adicione o módulo Nuxt (ou o plugin SurfaceOne no Vue puro)",
      setupReact:
        "Importe os estilos uma vez, no layout raiz (Next.js) ou no main.tsx",
      worksWith: "Funciona com",
    },
    previewLabel:
      "Pré-visualização ao vivo feita com componentes SurfaceOne: um cartão de receita com um minigráfico, membros da equipe com suas funções, interruptores de notificações e um chat de IA.",
  },
  components: {
    title: "Componentes",
    description:
      "Todos os componentes do SurfaceOne, agrupados por função: layout, elementos, formulários, dados, navegação, sobreposições, blocos de página, chat com IA, editor, mídia e fluxo.",
    lead: "Cada componente tem seu próprio entry point, então um app só inclui no bundle o que importa.",
    filterLabel: "Filtrar componentes",
    filterPlaceholder: "Filtrar por nome…",
    filterClear: "Limpar o filtro",
    noResults: "Nenhum componente corresponde a “{query}”.",
    count: "{count} componentes",
    categories: {
      layout: {
        name: "Layout",
        description: "Estruture uma tela: barras laterais, cards e divisores.",
      },
      element: {
        name: "Elemento",
        description:
          "Os blocos básicos: botões, badges, alertas e indicadores.",
      },
      form: {
        name: "Formulário",
        description:
          "Campos, seletores, interruptores, sliders e controles de escolha.",
      },
      data: {
        name: "Dados",
        description:
          "Exiba registros: tabelas, itens, listas e estados vazios.",
      },
      navigation: {
        name: "Navegação",
        description: "Percorra hierarquias.",
      },
      overlay: {
        name: "Sobreposição",
        description: "Diálogos, painéis, menus, tooltips e toasts.",
      },
      page: {
        name: "Página",
        description: "Cabeçalhos e ações de uma rota.",
      },
      chat: {
        name: "Chat com IA",
        description:
          "Threads, mensagens, balões e marcadores de status para assistentes.",
      },
      editor: {
        name: "Editor",
        description: "Renderize e escreva markdown.",
      },
      media: {
        name: "Mídia",
        description: "Gravação, reprodução, transcrições e linhas do tempo.",
      },
      flow: {
        name: "Fluxo",
        description:
          "Desenhe diagramas e fluxos de trabalho: uma tela de nós com conexões, controles, um minimapa e uma barra de ferramentas acoplável.",
      },
    },
    page: {
      import: "Importação",
      usage: "Uso",
      api: "Referência da API",
      selector: "Seletor",
      exportAs: "Exportado como",
      inputs: "Inputs",
      outputs: "Outputs",
      name: "Nome",
      type: "Tipo",
      default: "Padrão",
      required: "obrigatório",
      twoWay: "bidirecional",
      noInputs: "Nenhum input.",
      openInStorybook: "Abrir no Storybook",
      viewSource: "Ver código-fonte",
      previous: "Anterior",
      next: "Próximo",
      preview: "Pré-visualização",
      code: "Código",
      framework: "Framework",
      vueMissing: "Ainda não há componente Vue.",
      vueReadme: "Veja o que o pacote Vue inclui",
      nuxtNote:
        "No Nuxt, adicione `@surface-one/vue/nuxt` a `modules` em `nuxt.config.ts`: ele importa automaticamente todos os componentes `Sone*`, então o import acima é opcional.",
      reactMissing: "Ainda não há componente React.",
      reactReadme: "Veja o que o pacote React inclui",
      availability: "Disponível em",
      available: "disponível",
      unavailable: "ainda não disponível",
      nativeAvailable: "Está disponível em React Native.",
      nativeMissing: "Ainda não está disponível em React Native.",
      nextNote:
        'No Next.js, use os componentes direto nos server components: os que guardam estado estão marcados com `"use client"` no pacote.',
      kind: {
        component: "Componente",
        directive: "Diretiva",
        pipe: "Pipe",
      },
    },
    diagrams: {
      title: "Diagramas",
      intro:
        "Um bloco de código `mermaid` é desenhado como diagrama quando o app entrega seu Mermaid ao SurfaceOne; sem isso continua sendo um bloco de código. Instale o `mermaid` 11.15.0 ou mais recente e adicione o loader uma vez. O Mermaid só é carregado quando há um diagrama na página.",
      types:
        "São desenhados: fluxogramas, diagramas de sequência, de estados, entidade-relacionamento e de classes, mapas mentais e linhas do tempo. Outros tipos (como `gantt` e gráficos numéricos), conteúdo não permitido e diagramas com erros mostram o código-fonte com uma nota curta.",
      safety:
        "O código-fonte é tratado como não confiável: o Mermaid roda no modo `strict` sem HTML nos rótulos, diretivas e instruções de estilo são removidas, tudo o que poderia baixar um arquivo é recusado e o desenho é limpo novamente antes de chegar à página. No editor, o diagrama continua sendo código editável e é desenhado na pré-visualização.",
      native:
        "O React Native não tem `sone-markdown`: use `SoneMermaidDiagram` para os blocos `mermaid` da sua própria visualização de markdown. O Mermaid precisa de um DOM, então você passa uma tela para ele — no celular, um componente DOM do Expo em volta de `SoneDiagramDomCanvas` (instale `mermaid` e `dompurify`).",
    },
    entries: {
      sidebar:
        "Uma barra lateral de aplicativo recolhível com cabeçalho, grupos, menus, badges, rail e área de conteúdo recuada — o Sidebar do shadcn/ui para Angular.",
      card: "Uma superfície que agrupa conteúdo relacionado, com cabeçalho, título, descrição, ação, conteúdo e rodapé.",
      separator:
        "Uma linha fina de um pixel entre conteúdos, horizontal ou vertical, decorativa ou semântica.",
      "scroll-area":
        "Um contentor de deslocamento com barras finas nas cores dos tokens e o deslocamento nativo do navegador — vertical, horizontal ou ambos, acessível pelo teclado quando o conteúdo transborda e com margens esbatidas opcionais.",
      resizable:
        "Painéis lado a lado ou empilhados com pegas entre eles — arraste-os ou use o teclado do divisor de janelas do WAI-ARIA, com tamanhos mínimo e máximo, painéis recolhíveis, tamanhos bidirecionais e gravação opcional.",
      collapsible:
        "Mostre e oculte uma região com um gatilho que mantém aria-expanded e aria-controls sincronizados.",
      disclosure:
        "Uma seção de revelação progressiva que segue o padrão Disclosure do WAI-ARIA.",
      accordion:
        "Seções empilhadas que mostram e ocultam o seu conteúdo, uma ou várias de cada vez, seguindo o padrão Accordion do WAI-ARIA.",
      breadcrumb:
        "O caminho de links da página inicial até a atual, com separadores, reticências para os itens recolhidos e links compatíveis com o router.",
      "navigation-menu":
        "Navegação do site: links e acionadores em um nav, cada acionador revela um painel de links ao clicar, ao passar o ponteiro ou pelo teclado; botões de expansão e links de verdade, não um menu ARIA.",
      "app-bar":
        "A barra superior de um ecrã: um botão ou link para voltar, o título como cabeçalho real com um subtítulo e ações no fim, num header que pode ficar fixo no topo e respeita o notch.",
      "tab-bar":
        "Navegação inferior ao estilo móvel: links ou botões com ícones e o rótulo do separador ativo, como uma pílula flutuante ou uma barra de largura total que respeita o indicador de início.",
      rail: "Uma coluna estreita de botões com ícones ao lado da página para os locais da app, com o local atual em relevo, dicas e distintivos “ocupado”, “atenção” ou “ok”.",
      "tab-strip":
        "Separadores de documentos para uma janela de desktop: um ponto de estado e uma nota por separador, botões de fechar e novo separador, setas e Delete ou ⌘W para fechar.",
      mark: "Uma marca de app ou de origem: um pequeno mosaico arredondado com um gradiente num de doze tons e um glifo branco, num tamanho predefinido ou qualquer.",
      pagination:
        "Navegação entre páginas com botões de anterior e seguinte, a página atual destacada e reticências para as páginas omitidas: links combináveis ou um componente pronto a usar controlado pelo número de páginas.",
      alert:
        "Um destaque para informações importantes, com título, descrição, ação e cinco tons.",
      avatar:
        "Uma imagem de usuário com fallback para iniciais e um ícone genérico quando a sessão está encerrada.",
      "avatar-group":
        "Avatares sobrepostos com um “+N” para os restantes: pessoas com imagem ou iniciais, ou avatares filhos, limitados por max, como um único grupo com nome.",
      badge:
        "Um rótulo compacto para status, contagens ou tags, com seis variantes e quatro tons de status.",
      banner:
        "Um aviso de status em uma linha com um ícone à frente; erros e alertas são anunciados aos leitores de tela.",
      "bar-chart":
        "Um gráfico de colunas para uma série curta com rótulos de eixo, dica ao passar o cursor e ao focar, navegação pelas setas e uma tabela de dados oculta para leitores de tela.",
      "line-chart":
        "Uma ou mais séries sobre categorias ou tempo: linhas retas ou suavizadas, um eixo de valores com marcas redondas, pontos, legenda e tooltip, com foco itinerante e uma tabela de dados oculta.",
      "area-chart":
        "Séries desenhadas como áreas preenchidas, sobrepostas ou empilhadas, com o eixo, a legenda, o tooltip, o foco itinerante e a tabela de dados oculta do gráfico de linhas.",
      "donut-chart":
        "As partes de um todo como um anel: um segmento por parte, o total no centro, uma legenda com os valores e segmentos que se podem apontar ou percorrer com as setas.",
      "bar-list":
        "Uma lista ordenada de barras horizontais com rótulo e o valor ao lado, escaladas pelo maior valor ou pelo total; o rótulo aceita qualquer template.",
      button:
        "O botão único: seis variantes, quatro tamanhos de texto e quatro tamanhos de ícone quadrado, além de grupos de botões.",
      icon: "Ícones SVG inline desenhados em currentColor — sem fonte de ícones, sem requisição extra.",
      kbd: "Teclas e combinações de teclas.",
      logo: "As marcas SurfaceOne, IndexOne e Ivy, que mudam conforme o modo de cor.",
      progress:
        "Uma barra de progresso linear, determinada ou indeterminada, com o papel acessível progressbar.",
      "download-progress":
        "Uma barra de progresso com legenda atualizada ao vivo e uma ação de cancelar opcional.",
      meter:
        "Um indicador segmentado para quantidades ordinais aproximadas, como precisão ou velocidade.",
      skeleton:
        "Um placeholder pulsante dimensionado pelo elemento host enquanto o conteúdo carrega.",
      sparkline:
        "Um gráfico de linha, área, barras ou calor do tamanho de uma palavra, sem eixos, em um único SVG esticado; decorativo por padrão ou uma imagem com um resumo falado.",
      spinner:
        "Um indicador de carregamento giratório desenhado em currentColor, em qualquer tamanho.",
      "status-dot":
        "Um pequeno ponto de estado redondo num tom semântico, com pulsação e nome acessível opcionais.",
      input:
        "Campos, rótulos, descrições, erros e grupos de input com complementos — inputs nativos estilizados pelo sistema.",
      "image-picker":
        "Um campo de imagem tocável sobre um input de ficheiro nativo: um marcador tracejado e depois a pré-visualização com botões para alterar e remover, que guarda o ficheiro escolhido ou o URL de uma imagem guardada.",
      select:
        "Um select nativo como controle de formulário, com opções projetadas.",
      calendar:
        "Uma grade mensal para escolher uma data, um intervalo ou várias datas, com as teclas de grade de datas do WAI-ARIA, mínimo e máximo, dias desativados e nomes de meses do Intl.",
      "date-picker":
        "Um botão que mostra uma data e abre um calendário num popover, para uma data ou um intervalo, como controle de formulário com formatação do Intl.",
      combobox:
        "Um campo de texto que filtra uma lista de opções enquanto você digita, com grupos, estado vazio, seleção múltipla como chips e as teclas de combobox do WAI-ARIA, como controle de formulário.",
      checkbox:
        "A caixa de seleção nativa com estado indeterminado, ligada ao seu rótulo por um campo, para formulários e listas “selecionar tudo”.",
      "radio-group":
        "Um conjunto de botões de opção nativos que partilham um nome e um valor, com as teclas de seta e uma única parada de Tab, como controle de formulário.",
      switch:
        "Um interruptor liga/desliga que funciona como controle de formulário, em dois tamanhos.",
      slider:
        "Um slider de intervalo com preenchimento na cor de destaque e um controle redondo, utilizável como controle de formulário.",
      "power-slider":
        "Uma escala discreta como controle de intervalo, que mostra uma prévia enquanto você arrasta e confirma ao soltar.",
      segmented:
        "Um controle segmentado de escolha única renderizado a partir de dados — o padrão Claro / Escuro / Sistema.",
      "toggle-group":
        "Toggles, grupos de toggles e abas com foco itinerante e em qualquer orientação.",
      "choice-card":
        "Cards de rádio ricos em que o card inteiro é a opção, com uma única parada de tabulação e navegação pelas setas.",
      "secret-field":
        "Digite, salve e limpe um segredo, como uma chave de API, com status definido / não definido.",
      "copy-button":
        "Copie um valor para a área de transferência com uma breve confirmação “Copiado” que os leitores de ecrã também ouvem.",
      "input-otp":
        "Um campo de código de uso único: um único campo real desenhado como casas separadas, para que colar, o preenchimento automático e os leitores de ecrã simplesmente funcionem.",
      "password-input":
        "Um campo de palavra-passe com um botão mostrar / ocultar, como controlo de formulário.",
      stepper:
        "O progresso num fluxo de várias etapas como pontos ou etapas numeradas, com o contador “Etapa x de y”.",
      rating:
        "Estrelas para uma nota: uma imagem somente leitura com frações ou um grupo de rádio para avaliar pelo teclado, como controle de formulário.",
      textarea:
        "O campo nativo de várias linhas com o visual da skin: altura automática entre um mínimo e um máximo de linhas, estado inválido e um contador de caracteres que anuncia quantos restam.",
      "file-upload":
        "Uma área de soltar em volta do campo de arquivo nativo: clique ou solte arquivos, verificados quanto aos tipos aceitos e aos limites de tamanho e quantidade, e listados com o tamanho, uma pré-visualização da imagem e um botão para remover.",
      "input-number":
        "Um campo numérico com botões de menos e mais: um spinbutton com setas, Page Up / Down e Home / End, limitado a min e max, como controle de formulário.",
      flow: "Uma tela de nós para diagramas e fluxos: nós arrastáveis, conexões curvas com rótulos, pontos de conexão, panorâmica e zoom, controles e um minimapa.",
      dock: "Uma barra de ferramentas de desenho acoplada à borda superior, inferior, esquerda ou direita de uma tela, com navegação por setas e dicas.",
      confirm:
        "Uma confirmação no próprio lugar em vez de um modal: título, descrição e erro, primeiro Cancelar e depois Confirmar, foco na ação, Esc cancela e estado ocupado.",
      "search-field":
        "Uma caixa de pesquisa com lupa e botão de limpar; Enter envia e Esc limpa. Funciona como controle de formulário.",
      "collapsible-section":
        "Uma seção com título que recolhe: um botão de cabeçalho com seta, subtítulo e contagem, e o conteúdo abaixo.",
      "filter-chips":
        "Botões de filtro de escolha única gerados a partir de dados, como chips ou abas, com uma contagem por opção e navegação por setas.",
      "section-heading":
        "A linha de título de uma seção: um h2 a h4 real nomeado só pelo título (a contagem opcional é lida depois), com ações no final.",
      "load-more":
        "O botão “Mostrar mais” no fim de uma lista paginada, com o número restante, um estado de carregamento e nova tentativa após um erro.",
      "tag-input":
        "Escreva etiquetas como chips removíveis: Enter ou uma vírgula adiciona uma, Backspace remove a última; funciona como controlo de formulário.",
      table:
        "Uma tabela de dados densa definida por templates de coluna, com legenda e estado vazio.",
      "data-table":
        "Uma tabela orientada a dados construída sobre Table: colunas ordenáveis, filtro global, paginação, seleção de linhas com caixas de seleção, menu de visibilidade de colunas e estados de carregamento e vazio.",
      carousel:
        "Slides numa faixa com scroll-snap, sem dependências: Anterior e Próximo, pontos opcionais, deslizar e teclas de seta, repetição em ciclo, vários slides por vista e reprodução automática opcional que pausa ao passar o ponteiro e no foco, segundo o padrão Carousel do WAI-ARIA.",
      item: "Uma linha com mídia, título, descrição e ações — para listas e configurações.",
      "empty-state": "Explique uma tela vazia e ofereça o próximo passo.",
      graph:
        "Um diagrama de rede interativo em um canvas: layouts de forças, em grupos e em camadas, panorâmica e zoom, navegação por teclado e uma lista de nós.",
      "source-list":
        "Uma lista de fontes com título, em chips ou linhas, com um botão “mostrar mais”. Ou recolhidas num só chip com marcas sobrepostas e uma contagem que abre a lista.",
      "chart-legend":
        "Amostras de cor e uma legenda de gráfico cujos itens podem mostrar ou ocultar séries.",
      "stacked-bar":
        "Uma barra dividida nas partes de um total, com trilho restante opcional, legenda e um resumo para leitores de tela.",
      stat: "Números-chave em uma lista de descrição: rótulo, valor, observação e tendência, como cards, blocos rebaixados ou uma linha simples.",
      command:
        "Uma lista e paleta de comandos com busca: campo combobox, opções destacadas pelo teclado, grupos e filtragem integrada.",
      tree: "Navegação por teclado em uma árvore de linhas: setas, expandir e recolher, busca ao digitar e uma única parada de Tab, seguindo o padrão tree do WAI-ARIA.",
      "tree-row":
        "Uma linha de árvore de arquivos com recuo, botão de expandir, seleção e ações.",
      dialog:
        "Diálogos modais e diálogos de alerta com gerenciamento de foco e fechamento por Esc e pelo clique no fundo.",
      sheet: "Um painel modal ancorado em qualquer borda da janela.",
      drawer:
        "Um Sheet que se fecha com um gesto: um painel de baixo ou de qualquer borda com uma alça, fecho por deslizamento e pontos de paragem opcionais, mantendo a retenção do foco, o Escape e o fundo escurecido do Sheet.",
      menu: "Menus suspensos com grupos, rótulos, atalhos, itens de checkbox e rádio, e submenus.",
      "context-menu":
        "Os itens, submenus e teclas da família de menus, abertos onde são pedidos: com o clique direito no ponteiro, com um toque longo sob o dedo ou com a tecla de menu de contexto e Shift+F10.",
      menubar:
        "Uma barra de menus no estilo desktop construída com a família de menus: uma única parada de tabulação, setas entre os menus e para os vizinhos, e troca ao passar o ponteiro quando um menu está aberto.",
      popover:
        "Um painel não modal ancorado ao seu acionador, posicionado em qualquer lado, que recebe o foco e fecha com Escape ou um clique fora.",
      "hover-card":
        "Um cartão de pré-visualização para um link, exibido ao passar o ponteiro ou ao receber foco do teclado após um breve atraso e mantido aberto enquanto o ponteiro estiver no link ou no cartão; não modal, abre com um toque em telas sensíveis ao toque.",
      "row-menu":
        "O menu suspenso de reticências para ações por linha, com tratamento de clique externo e teclado.",
      tooltip:
        "Uma tooltip de hover e foco para controles só com ícone, em qualquer lado, com seta opcional.",
      toaster:
        "Notificações toast empilhadas com ações e fechamento — o app controla a fila.",
      "page-header":
        "O bloco de título de uma rota, com sobretítulo, título, descrição e ações.",
      "page-actions":
        "As ações de cabeçalho de uma página de documento: status, um controle principal e um menu de overflow.",
      "page-hero":
        "O bloco de abertura de uma landing page: um antetítulo, o título como cabeçalho real, uma descrição e links de chamada para ação, com multimédia ao lado ou por baixo e lados trocáveis.",
      "page-section":
        "Uma secção de uma landing page: um ícone, um antetítulo, o título como cabeçalho real, uma descrição, uma grelha de funcionalidades com ícones e links, e multimédia ao lado ou por baixo.",
      "pricing-plan":
        "Os planos de uma página de preços: um título com distintivo, o preço (riscado quando um desconto o substitui) com a faturação, uma lista de funcionalidades com visto, uma chamada para ação e condições, com um plano em destaque.",
      "page-footer":
        "O rodapé de um site: a sua marca, colunas de links com título numa navegação com nome e uma linha inferior com o copyright e o seu próprio conteúdo, num elemento footer.",
      "page-site-header":
        "O cabeçalho de um site: um logótipo, a navegação e ações, com um botão de menu que abre a navegação num painel Sheet em ecrãs estreitos, num header que pode ficar fixo no topo.",
      chat: "A anatomia completa do chat: painel, thread, mensagens, compositor, envio, sugestões e indicador de digitação. Os anexos ficam acima do campo como pequenos cartões que se podem remover.",
      terminal:
        "Uma conversa com um agente como terminal: um log monoespaçado em que as suas linhas se destacam, a atividade das ferramentas discreta, um estado ao vivo que diz quem está a trabalhar e há quanto tempo, e um prompt.",
      "agent-chat":
        "A mesma conversa com um agente como chat: as suas mensagens em balões de destaque, os agentes sob os seus avatares, a atividade das ferramentas discreta, um estado de trabalho ao vivo e uma caixa de mensagem. Troca-se com o Terminal peça a peça. Uma pergunta do agente com linhas de resposta e teclas numéricas, e uma linha recolhida “Pensou durante N segundos”.",
      "chat-history":
        "Conversas guardadas com o assistente: filtre por título, abra uma e agrupe-as por antiguidade numa barra lateral, com estados de carregamento, vazio e erro.",
      message:
        "Uma entrada da thread: avatar, cabeçalho, balões e rodapé, alinhada no início ou no fim.",
      bubble:
        "O balão de fala de uma mensagem, nas variantes default, secondary, muted e ghost.",
      marker:
        "Uma linha de status na thread, como “Pensando…” ou “4 notas pesquisadas”.",
      markdown:
        "Renderize markdown no estilo GitHub como texto formatado e edite-o com barra de ferramentas, pré-visualização ao vivo e visualização dividida. Blocos Mermaid podem ser desenhados como diagramas.",
      "audio-player":
        "Um player de gravação compacto com avanço/retrocesso, progresso, tempo e velocidade de reprodução.",
      recording:
        "Botão de gravar, alternância do microfone, medidor de nível, orbe de status, cronômetro, indicador de gravação e status de processamento para interfaces de captura.",
      "speaker-chip":
        "As iniciais de quem fala em um avatar na cor do seu papel e o seu nome, obtidos de uma única chave de falante da transcrição.",
      transcript:
        "Uma transcrição agrupada por turno de fala, em que um clique leva ao trecho correspondente.",
      "side-panel":
        "Um painel acoplado ao lado da página, com cabeçalho, título, ações, botão de fechar e um corpo com rolagem.",
      "floating-bar":
        "A pílula que flutua sobre todos os apps enquanto a gravação está pronta, em andamento ou em processamento, com um botão de fechar.",
      "live-transcript": "O registro de legendas de uma gravação em andamento.",
      timeline:
        "Faixas de blocos e uma faixa de capítulos em uma mesma escala de tempo, com cursor de reprodução, capítulos e legenda.",
    },
  },
  guide: {
    title: "Guia",
    description:
      "Aprenda a instalar, personalizar o tema e usar o SurfaceOne em um app Angular.",
    pages: {
      introduction: {
        title: "Introdução",
        description:
          "O que é o SurfaceOne, em que ele se baseia e como os pacotes se encaixam.",
        blocks: [
          {
            p: "SurfaceOne é o design system por trás do IndexOne, extraído em pacotes que qualquer app pode usar. Ele segue as convenções do **shadcn/ui**, portadas para Angular pela anatomia do **spartan/ui**, e lê todos os valores de design tokens.",
          },
          { h2: "Pacotes" },
          {
            list: [
              "`@surface-one/tokens` — CSS independente de framework: tokens, as seis skins nos modos claro e escuro, cores de destaque e fontes latin-ext.",
              "`@surface-one/angular` — os componentes. Cada família de componentes tem seu próprio entry point, como `@surface-one/angular/button`.",
            ],
          },
          {
            p: "`@surface-one/vue` leva os mesmos componentes para Vue 3 e Nuxt (com o módulo `@surface-one/vue/nuxt`), e `@surface-one/react` para React 19 e Next.js. Todos compartilham `@surface-one/tokens`, para que um tema fique idêntico em qualquer framework.",
          },
          {
            p: "`@surface-one/react-native` os leva para iOS e Android, com os mesmos tokens resolvidos para React Native. Veja [React Native](/guide/react-native).",
          },
          { h2: "Baseado em spartan/ui, shadcn/ui e Nuxt UI" },
          {
            list: [
              "**spartan/ui** (ng-spartan) — a anatomia Angular: partes baseadas em diretivas, nomes de inputs e comportamento.",
              "**shadcn/ui** — o núcleo visual: variantes, tamanhos e os estilos sobre os quais nossas skins são construídas.",
              "**Nuxt UI** — a documentação: categorias de componentes, templates, o servidor MCP e as skills de agente.",
            ],
          },
          { h2: "Princípios" },
          {
            list: [
              "**Somente tokens.** Os componentes consomem `var(--token)`; uma skin redeclara tokens e nunca cria um fork de um componente.",
              "**Nativo primeiro.** Um botão é um `<button>`, um seletor é um `<select>`. O ARIA preenche as lacunas que o HTML nativo deixa.",
              "**Signals e zoneless.** Componentes standalone, OnPush, inputs, models e outputs com signals.",
              "**Ilhas opacas sobre um único painel de vidro.** O conteúdo fica sempre sobre uma superfície opaca; só a moldura do app mostra o fundo pintado e nada é desfocado — uma interface tranquila com um destaque contido.",
            ],
          },
          { h2: "Nomenclatura" },
          {
            p: "Todo seletor de elemento começa com `sone-` (`<sone-dialog>`, `<sone-switch>`) e toda diretiva de atributo com `sone` (`button[soneBtn]`, `[soneCard]`). Os símbolos TypeScript começam com `Sone`.",
          },
          {
            note: "Quer explorar todos os estados de um componente? O [Storybook](/storybook/) renderiza cada um com controles ao vivo.",
          },
        ],
      },
      installation: {
        title: "Instalação",
        description:
          "Adicione o SurfaceOne a uma aplicação Angular 22 em três passos.",
        blocks: [
          { h2: "1. Instale os pacotes" },
          { code: "install" },
          {
            p: "O entry point de markdown também precisa das suas peer dependencies opcionais (`marked`, `dompurify` e os pacotes `@codemirror/*`). Instale-as apenas se você importar `@surface-one/angular/markdown`. Adicione o `mermaid` apenas se quiser [diagramas](/components/markdown).",
          },
          { h2: "2. Carregue os estilos" },
          {
            p: "Adicione os tokens e a folha de estilos dos componentes ao array `styles` do seu build target, com os tokens primeiro:",
          },
          { code: "angularJson" },
          {
            p: "Os estilos dos componentes são globais de propósito: a maioria das partes é projetada ou renderizada em portais, onde o encapsulamento emulado não alcança.",
          },
          { h2: "3. Ative a localização" },
          {
            p: "Os componentes marcam suas strings embutidas (como “Close”) com `$localize`, então adicione o polyfill:",
          },
          { code: "localize" },
          { h2: "Use um componente" },
          { code: "usage" },
          {
            p: "Em seguida, escolha uma skin e um modo de cor na página [Tema](/theme).",
          },
        ],
      },
      "react-native": {
        title: "React Native",
        description:
          "Use os componentes do SurfaceOne em um app React Native ou Expo, com o tema dos mesmos tokens e skins.",
        blocks: [
          {
            p: "`@surface-one/react-native` leva os componentes para iOS e Android. Ele usa os mesmos nomes `Sone*` e as mesmas props do pacote React sempre que fazem sentido em um celular, com os mesmos papéis, nomes e estados para leitores de tela. React Native não tem CSS, então cada token é resolvido com antecedência para cada skin, modo de cor e cor de destaque, e um provider entrega os valores a todos os componentes.",
          },
          { h2: "1. Instale os pacotes" },
          { p: "Em um app Expo (SDK 53 ou mais recente):" },
          { code: "installExpo" },
          {
            p: "Em um app React Native puro (0.78 ou mais recente, com a New Architecture):",
          },
          { code: "installReactNative" },
          { h2: "2. Envolva o app no provider" },
          { code: "reactNativeProvider" },
          {
            list: [
              "`skin` — `surface`, `linen`, `studio`, `paper`, `minimalist` ou `neumorphism`, importada de `@surface-one/react-native/skins`. Cada skin é um módulo próprio, então o app só inclui no bundle as skins que usa.",
              "`colorMode` — `light`, `dark` ou `system` (o padrão, que segue o dispositivo).",
              "`accent` — `blue`, `teal`, `green`, `orange` ou `pink`; omita-o para usar a cor de destaque da própria skin.",
              "`tokens` sobrescreve valores individuais, e `messages` traduz as strings embutidas.",
            ],
          },
          {
            p: "O provider é opcional: sem ele, os componentes são renderizados com Minimalist, no modo claro, em inglês.",
          },
          { h2: "Tokens nas suas próprias views" },
          {
            p: "Cada token mantém seu nome de CSS em camelCase (`--surface-raised` → `surfaceRaised`, `--space-4` → `space4`). Cores são strings, comprimentos são números em dp e sombras são strings de `boxShadow`:",
          },
          { code: "reactNativeTokens" },
          { h2: "Fontes" },
          {
            p: "Por padrão, os componentes usam a fonte da plataforma. Para usar as famílias da skin, carregue-as primeiro e depois defina `fonts`:",
          },
          { code: "reactNativeFonts" },
          { h2: "O que muda em relação à web" },
          {
            list: [
              "`onPress` substitui `onClick`, e `style` (mesclado por último) substitui `className`.",
              "Estados de toque substituem estados de hover. O anel de foco aparece com o foco do teclado.",
              "Diálogos e sheets são modais nativos: tocar no fundo ou pressionar o botão Voltar do Android os fecha.",
              "O texto herda do seu componente: uma string dentro de um botão ou de um badge vira o seu rótulo, e `SoneText` e `SoneIcon` assumem a cor e o tamanho ao redor.",
              "A configuração de reduzir movimento do dispositivo para spinners, skeletons e transições.",
            ],
          },
          {
            note: "Formulários, overlays e componentes de exibição e de dados estão cobertos. As famílias exclusivas da web (sidebar, menus, tooltips, tabelas, markdown, flow, o chat de IA e o editor) não estão. Para blocos `mermaid` existe o `SoneMermaidDiagram`.",
          },
        ],
      },
      theming: {
        title: "Temas",
        description:
          "Troque skins, modos de cor e cores de destaque com três atributos, e sobrescreva qualquer token.",
        blocks: [
          { p: "Três atributos em `<html>` controlam todo o sistema:" },
          {
            list: [
              "`data-skin` — `surface`, `linen`, `studio`, `paper`, `minimalist` ou `neumorphism`.",
              "`data-theme` — `light`, `dark` ou `system` (sem o atributo, o sistema também é seguido).",
              "`data-accent` — `blue`, `teal`, `green`, `orange` ou `pink`; sem o atributo, vale a cor de destaque da própria skin.",
            ],
          },
          { code: "themeAttributes" },
          { h2: "Evite o flash do tema errado" },
          {
            p: "Defina os atributos antes da primeira renderização com um pequeno script inline no `index.html`:",
          },
          { code: "themeScript" },
          { h2: "Sobrescreva tokens" },
          {
            p: "Toda decisão visual é uma propriedade personalizada. Redeclare uma sob o mesmo seletor para alterá-la em todo lugar:",
          },
          { code: "overrideTokens" },
          { p: "Veja todos os tokens, ao vivo, na página [Tema](/theme)." },
        ],
      },
      utilities: {
        title: "Utilitários",
        description:
          "Classes auxiliares globais de layout e texto incluídas na folha de estilos dos componentes.",
        blocks: [
          {
            p: "`@surface-one/angular/styles.css` (e `@surface-one/vue/styles.css`, `@surface-one/react/styles.css`) incluem algumas classes auxiliares globais, para que um app não reescreva os mesmos contêineres flex e estilos de texto em cada componente. Cada valor é um token.",
          },
          { h2: "Layout" },
          {
            list: [
              "`.stack` — uma coluna flex; espaçamento `--space-3`.",
              "`.cluster` — uma linha de chips ou botões que quebra e fica centralizada na vertical; espaçamento `--space-2`.",
              "`.row` — uma linha centralizada que não quebra; `.row-between` afasta suas pontas. Espaçamento `--space-2`.",
              '`data-gap="1"` … `"8"` em qualquer uma delas escolhe o passo `--space-1` … `--space-8`.',
            ],
          },
          { code: "layoutUtilities" },
          { h2: "Texto" },
          {
            list: [
              "`.text-hint` — uma linha secundária sob um controle ou um estado vazio: cor secundária, `sm`, entrelinha normal, sem margem.",
              "`.text-caption` — letra miúda: cor atenuada, `xs`.",
              "`.truncate` — uma linha cortada com reticências; `min-width: 0` permite que ela encolha dentro de uma trilha flex ou grid.",
              "`.list-reset` — um `<ul>` / `<ol>` sem marcadores, margem ou preenchimento.",
              "Também existem `.text-secondary`, `.text-muted`, `.text-success`, `.text-danger`, `.section-label` e `.sr-only`.",
            ],
          },
          { code: "textUtilities" },
          {
            note: "São nomes de classe comuns. Se o seu app já usa `.row` ou `.stack` para outra coisa, a regra global também se aplica ali: renomeie a sua classe ou considere as propriedades que ela define.",
          },
          { h2: "Regras de estilo" },
          {
            p: "`@surface-one/stylelint-config` transforma a regra de «apenas tokens» num lint. Usa só regras nativas do stylelint, lê arquivos `.css`, `.scss` e os blocos `<style>` dos arquivos `.vue`, e cada mensagem indica o token a usar:",
          },
          {
            list: [
              "Sem cores cruas: nada de hex, cores nomeadas ou `rgb()` / `hsl()` / `oklch()`. Use um token do tema como `var(--text-primary)`, ou `color-mix()` sobre tokens para um tom; `transparent` e `currentColor` continuam permitidos.",
              "Sem `px` crus em `gap`, `padding`, `margin`, `border-radius`, `box-shadow`, `font-size` ou `letter-spacing`: use `--space-*`, `--radius-*`, `--shadow-*`, `--font-size-*` e `--tracking-*`. `0` é permitido, e os tamanhos estruturais (`width`, `height`, `min-*`, `max-*`, `inset`) mantêm os seus pixels.",
              "`z-index` usa a escala `--z-*` — `var(--z-raised)`, `var(--z-dropdown)`, `var(--z-modal)` … — ou um passo a partir de um degrau, `calc(var(--z-raised) + 1)`.",
              "A linha fina é `var(--border-width-thin) solid`, nunca `1px solid`.",
              "`backdrop-filter` é apenas o véu da skin: `blur(var(--scrim-blur))`.",
              "As durações vêm de `--transition`, `--transition-fast` e dos passos `--duration-*`, nunca de `ms` ou `s` crus.",
            ],
          },
          { code: "stylelintInstall" },
          { code: "stylelintConfig" },
          {
            p: "Isente apenas os arquivos que definem os seus próprios tokens. Quando um valor cru é realmente estrutural, silencie essa única linha e diga porquê — uma desativação sem motivo, ou que não silencia nada, também é um erro:",
          },
          { code: "stylelintDisable" },
        ],
      },
      fonts: {
        title: "Fontes",
        description:
          "Fontes variáveis auto-hospedadas com os subconjuntos latin e latin-ext.",
        blocks: [
          {
            p: "`@surface-one/tokens` inclui todas as fontes que referencia — Inter, Geist, Geist Mono, Figtree, DM Sans, JetBrains Mono, Schibsted Grotesk e Source Serif 4 — como fontes variáveis WOFF2 auto-hospedadas. Nada é carregado de uma CDN.",
          },
          { h2: "latin-ext é obrigatório" },
          {
            p: "Cada família vem em dois arquivos: **latin** e **latin-ext**. O subconjunto latin sozinho não tem ą, ć, ę, ł, ń, ś, ź, ż (nem ő, ř, ș …), então o navegador desenharia esses glifos com uma fonte do sistema no meio da palavra. A divisão por `unicode-range` faz com que a página só baixe o arquivo latin-ext quando renderiza um desses caracteres.",
          },
          { code: "fontFace" },
          {
            p: "Textos em chinês e japonês recorrem à fonte CJK da própria plataforma por meio de cada pilha de fontes.",
          },
          { h2: "Adicionando uma fonte" },
          {
            p: "Uma nova família só é aceita com os dois subconjuntos. Adicione os dois arquivos WOFF2 em `packages/tokens/fonts/` e um par de regras `@font-face` em `fonts.css`.",
          },
        ],
      },
      accessibility: {
        title: "Acessibilidade",
        description:
          "Como o SurfaceOne atende ao WCAG 2.2 AA e o que ainda é responsabilidade do seu app.",
        blocks: [
          {
            p: "O SurfaceOne busca o **nível AA do WCAG 2.2**. Os componentes seguem as WAI-ARIA Authoring Practices, e este site de documentação é testado com axe-core em todas as páginas, nos modos claro e escuro.",
          },
          { h2: "O que os componentes fazem" },
          {
            list: [
              'Usam elementos nativos primeiro — `<button>`, `<select>`, `<input type="checkbox">` — para que o suporte a teclado e leitores de tela venha de graça.',
              'Implementam os padrões ARIA: disclosure (`aria-expanded`, `aria-controls`), grupos de rádio com uma única parada de tabulação e setas, menus, diálogos que prendem e restauram o foco, `role="progressbar"` com valores.',
              "Exibem um anel de foco visível em toda parte interativa (`--focus-ring`).",
              "Respeitam `prefers-reduced-motion` e mantêm o contraste do texto em 4,5:1 ou mais em todas as skins.",
            ],
          },
          { h2: "O que é responsabilidade do seu app" },
          {
            list: [
              "Dar um `aria-label` a todo botão só com ícone.",
              "Rotular todo controle de formulário — use `soneFieldLabel` ou um `<label for>`.",
              "Definir `<html lang>` e um título de documento significativo para cada rota.",
              "Anunciar os resultados assíncronos relevantes, por exemplo com o toaster ou uma live region.",
            ],
          },
        ],
      },
      "design-rules": {
        title: "Regras de design",
        description:
          "O que é uma boa tela feita com SurfaceOne: as regras que o IndexOne segue, para todas as apps.",
        blocks: [
          {
            p: "Tokens e componentes dão a cada app as mesmas peças. Estas regras dizem como juntá-las, para que uma tela de qualquer app MonoOne se leia da mesma forma. Vêm do IndexOne, e o skin Surface foi feito para torná-las fáceis de seguir.",
          },
          { h2: "O que toda tela precisa fazer" },
          {
            list: [
              "**Uma pergunta.** Escreva a pergunta da tela numa frase antes de construí-la. A maior coisa da tela responde a ela.",
              "**Dados primeiro.** O primeiro objeto real (uma linha, uma nota, uma resposta) começa nos 30% superiores de uma janela 1440×900. Busca, filtros, abas e títulos dividem esse espaço, e um controle de que ninguém precisa agora vai para um menu.",
              "**A tarefa principal está a um clique.** Dê um nome a ela e faça dela o único botão preenchido da tela.",
              "**Palavras reais.** Use as palavras que uma pessoa usa no trabalho. O estado interno nunca chega à tela.",
              "**Estados reais.** Toda tela tem seus estados vazio, carregando, erro e sem permissão. Um controle desativado continua legível e diz por que está desativado.",
            ],
          },
          { h2: "Padrões a evitar" },
          {
            list: [
              "**Rótulos em maiúsculas espaçadas em cada seção.** Use só a inicial maiúscula, 12–14 px, em cinza. No máximo um rótulo em maiúsculas por tela.",
              "**Palavras de engenharia** como “Synced to sequence 12”. Diga o que a pessoa ganha: “Atualizado”.",
              "**Uma empresa de exemplo como placeholder.** Um rótulo acima do campo; o placeholder só mostra o formato.",
              "**Uma fileira de botões contornados iguais com um destrutivo no meio.** Uma ação principal, o resto mais discreto. A ação destrutiva vem por último, sozinha, e diz a sua consequência.",
              "**Uma pílula de estado ao lado de um botão de outra altura.** Uma linha com uma só altura de controle: estado à esquerda, ação à direita.",
              "**Um cartão dentro de um cartão dentro de um diálogo.** Uma seção é um título e um painel. Nenhum painel dentro de outro.",
              "**Um ícone num quadrado colorido ou uma pílula saturada.** Um ícone cinza de 16 px ou nenhum; pílulas usam um tom pálido com texto escuro da mesma cor.",
              "**O mesmo estado em todas as linhas.** Mostre um estado só quando ele foge do normal ou pede ação.",
              "**Monoespaçada para datas e durações.** Use a fonte do texto com algarismos tabulares. Monoespaçada é só para IDs, chaves e código.",
              "**Um nome cortado para caber os detalhes.** O nome vence; os detalhes vão para uma dica ou uma segunda linha.",
              "**Ícones coloridos por tipo de objeto.** Um só conjunto de ícones cinza. A cor marca apenas estado ou algo que pede ação.",
              "**Interface antes dos dados.** Veja “Dados primeiro”.",
              "**Um anel de destaque pesado em repouso.** Um anel de foco forte só para o teclado; um campo em repouso fica discreto.",
              "**Travessões longos em rótulos.** Rótulos curtos: “Seus motores”, não “Avançado — seus próprios motores na nuvem”.",
            ],
          },
          { h2: "Configurações" },
          {
            list: [
              "Uma visão cobre uma área, e o nome dela é o título.",
              "Cada seção é um título, uma linha de descrição e um painel de linhas separadas por filetes.",
              "Um só modelo de salvar por visão: cada controle se salva sozinho, ou um botão Salvar por painel. Nunca os dois.",
              "Mostre o que uma configuração produz, por exemplo para onde vai o texto ou qual motor responde.",
              "Esconda as opções que não se aplicam aqui.",
            ],
          },
          { h2: "Texto, cor e superfícies" },
          {
            list: [
              "Títulos têm 18–24 px. Nada menor que 11 px.",
              "A cor vai nos dados, no estado e na única ação principal, não na interface.",
              "Cada superfície tem borda ou sombra, nunca as duas. Só o que flutua tem sombra.",
              "Sem gradientes, vidro ou brilhos em fundos, botões, cartões ou texto. A única exceção é o fundo pintado atrás do vidro da janela, e o conteúdo nunca fica sobre ele.",
              "Tabelas e listas usam filetes e alinhamento: sem linhas zebradas nem faixas de cabeçalho, e números alinhados à direita.",
              "Dados de exemplo parecem reais e batem. Nada de Acme, Lorem ipsum ou Fulano de Tal.",
            ],
          },
          { h2: "Antes de mostrar uma tela" },
          {
            p: "Responda por escrito olhando capturas em 1440 e 1024 px:",
          },
          {
            list: [
              "A maior coisa responde à pergunta da tela e é lida primeiro?",
              "Todo bloco compartilha as bordas esquerda e direita? Há uma faixa morta ou um cartão esticado?",
              "A cor está só nos dados, no estado e na ação principal?",
              "Há palavras internas ou de engenharia?",
              "Algum dos padrões a evitar aparece nesta tela?",
            ],
          },
          {
            p: "Corrija os três piores e olhe de novo, no máximo três rodadas.",
          },
          { h2: "Produtos de referência" },
          {
            p: "Compare uma tela com o produto indicado para o seu tipo de trabalho. Pegue como eles ordenam, pesam e espaçam as coisas; não copie a marca. O SurfaceOne continua fornecendo os tokens e os componentes.",
          },
          {
            list: [
              "**Linear** — listas, linhas, estados, configurações, uma interface discreta.",
              "**ClickUp** — hierarquia de espaços de trabalho, alternar visões dos mesmos itens.",
              "**Claude Desktop** — uma conversa: thread, campo de mensagem, fontes, lista de conversas.",
              "**Codex desktop** — passos de trabalho visíveis, tarefas longas, lista de conversas.",
            ],
          },
          {
            note: "Estas regras adaptam as regras de telas do Taste Skill (MIT, `github.com/Leonxlnx/taste-skill`). Os valores por trás delas — um único raio de 12 px, linhas discretas, uma só ação preenchida — são os padrões do skin Surface; veja [Tema](/theme).",
          },
        ],
      },
      i18n: {
        title: "Internacionalização",
        description:
          "Traduza as strings embutidas e dê suporte a todos os sistemas de escrita.",
        blocks: [
          {
            p: "Os componentes têm pouquíssimo texto próprio, e toda string embutida (“Close”, “Show more”, “Downloading…”) é marcada com `$localize`. Traduza-as com o fluxo padrão de i18n do Angular:",
          },
          { code: "extractI18n" },
          {
            p: "Os plurais usam mensagens ICU e seguem as regras de plural da locale ativa. Datas e durações são formatadas com `Intl`.",
          },
          { h2: "Idiomas deste site" },
          {
            p: "Esta documentação está disponível em English, Polski, Español, Italiano, Français, Português, Deutsch, 简体中文 e 日本語 — os mesmos idiomas do site do IndexOne.",
          },
        ],
      },
      mcp: {
        title: "Servidor MCP",
        description:
          "Dê ao Claude Code, Codex, GitHub Copilot, Cursor e Windsurf acesso direto à documentação, à API e aos tokens do SurfaceOne.",
        blocks: [
          {
            p: "`@surface-one/angular-mcp` é um servidor Model Context Protocol. Seu assistente de IA pede a ele a API exata de um componente, um exemplo funcional, o código-fonte e os estilos, os guias, os templates de telas e as variáveis de tema — em vez de adivinhar. Tudo vem incluído no pacote: funciona offline e sempre corresponde à sua versão.",
          },
          { h2: "Claude Code" },
          { code: "mcpClaude" },
          { h2: "Codex" },
          { code: "mcpCodex" },
          { p: "Ou adicione-o ao `~/.codex/config.toml`:" },
          { code: "mcpCodexToml" },
          { h2: "VS Code com GitHub Copilot" },
          { p: "Adicione `.vscode/mcp.json` ao seu projeto:" },
          { code: "mcpVsCode" },
          { h2: "Cursor, Windsurf e Claude Desktop" },
          { code: "mcpJson" },
          { h2: "Ferramentas" },
          {
            list: [
              "`list_components` — todas as famílias de componentes com seu entry point e seletores.",
              "`get_component_docs` — descrição, import, um exemplo funcional e a API completa. Aceita nomes, slugs, classes ou seletores como `soneBtn`.",
              "`get_component_source_code` e `get_component_source_styles` — a implementação.",
              "`get_docs` — páginas de guia e notas de versão.",
              "`get_theme_variables` — valores dos tokens de cada skin nos modos claro e escuro.",
              "`list_templates` e `get_template` — telas completas para começar.",
            ],
          },
          { h2: "Experimente pedir" },
          {
            list: [
              "“Crie uma página de configurações com SurfaceOne: um switch, um select e um botão de salvar.”",
              "“Mostre a API do dialog do SurfaceOne.”",
              "“Quais tokens a skin Paper usa no modo escuro?”",
            ],
          },
          {
            note: "Combine o servidor com as [skills de agente](/guide/skills): as skills dizem ao seu assistente como trabalhar com o SurfaceOne, e o servidor fornece os fatos.",
          },
        ],
      },
      skills: {
        title: "Skills de agente",
        description:
          "Instale as skills do SurfaceOne para Claude Code, OpenAI Codex e GitHub Copilot com um único comando.",
        blocks: [
          {
            p: "Skills de agente são pastas com um `SKILL.md` que o assistente carrega quando uma tarefa precisa delas. Claude Code, Codex e GitHub Copilot compartilham o formato, então um único pacote atende aos três.",
          },
          {
            list: [
              "`surface-one-angular` — construir telas com os componentes: configuração, entry points, seletores `sone-`, tokens, overlays e formulários, com o catálogo completo de componentes.",
              "`surface-one-theming` — skins, modos claro, escuro e sistema, cores de destaque, sobrescrita de tokens e fontes latin-ext.",
              "`surface-one-a11y-review` — um checklist WCAG 2.2 AA para telas do SurfaceOne.",
            ],
          },
          { h2: "Instalação" },
          { code: "skillsAdd" },
          { h2: "Onde elas ficam" },
          {
            list: [
              "**Claude Code** — `.claude/skills/` (globalmente `~/.claude/skills/`).",
              "**Codex** — `.agents/skills/` (globalmente `~/.agents/skills/`).",
              "**GitHub Copilot** — `.agents/skills/` (globalmente `~/.copilot/skills/`).",
            ],
          },
          {
            p: "Depois de atualizar o SurfaceOne, execute o comando novamente com `--force` para atualizar as skills.",
          },
          {
            note: "Adicione também o [servidor MCP](/guide/mcp) — as skills usam as ferramentas dele quando ele está disponível.",
          },
        ],
      },
      contributing: {
        title: "Como contribuir",
        description:
          "Branches, Conventional Commits, pull requests e code owners.",
        blocks: [
          { p: "O SurfaceOne segue as mesmas regras do IndexOne." },
          { h2: "Branches e commits" },
          {
            list: [
              "Os nomes de branch seguem o formato `<type>/<kebab-slug>`, por exemplo `feat/sone-calendar`.",
              "Cabeçalhos de commit e títulos de PR seguem os Conventional Commits: `<type>(<scope>): <subject>`, com no máximo 100 caracteres e assunto em minúsculas.",
              "Nenhum tipo de atribuição — nada de trailers de coautoria de IA ou rodapés “generated with”.",
            ],
          },
          { code: "commit" },
          { h2: "Pull requests" },
          {
            p: "O corpo do PR é o template do repositório: uma linha curta por mudança real, em inglês simples. Todo PR precisa da aprovação de um code owner.",
          },
          { h2: "Adicionando um componente" },
          {
            list: [
              "Crie `packages/angular/<name>/` com o componente, `index.ts` e `ng-package.json`.",
              "Use o prefixo de seletor `sone-`, OnPush, inputs com signals e somente tokens.",
              "Adicione `<name>.stories.ts` e registre o componente no catálogo da documentação com uma demo.",
            ],
          },
        ],
      },
    },
  },
  theme: {
    title: "Tema",
    description:
      "Design tokens, skins, modos de cor e cores de destaque do SurfaceOne — ao vivo.",
    lead: "Todos os valores desta página são lidos dos tokens ativos. Altere os controles e o site inteiro acompanha.",
    controls: "Controles do tema",
    skin: "Skin",
    mode: "Modo",
    accent: "Destaque",
    accentDefault: "Padrão da skin",
    skins: {
      studio: "Studio",
      paper: "Paper",
      minimalist: "Minimalist",
      neumorphism: "Neumorphism",
      surface: "Surface",
      linen: "Linen",
    },
    accents: {
      blue: "Azul",
      teal: "Verde-azulado",
      green: "Verde",
      orange: "Laranja",
      pink: "Rosa",
    },
    sections: {
      colors: "Papéis de cor",
      colorsLead:
        "Cores semânticas. Os componentes usam esses nomes, nunca um tom da paleta.",
      chart: "Cores de gráficos",
      chartLead:
        "Oito cores categóricas para séries, faixas e tipos de nó, uma escala sequencial de cinco passos e o par positivo / negativo. Cada uma mantém pelo menos 3:1 sobre as superfícies de cartão e de página em cada skin e modo.",
      palette: "Paletas de destaque",
      typography: "Tipografia",
      typographyLead: "A escala tipográfica compartilhada por todas as skins.",
      radius: "Raio",
      spacing: "Espaçamento",
      shadows: "Sombras",
      tokens: "Todos os tokens",
      tokensLead:
        "Os arquivos de tokens de @surface-one/tokens e as propriedades personalizadas que cada um declara.",
    },
    sample:
      "Um pequeno jabuti xereta viu dez cegonhas felizes — Zażółć gęślą jaźń",
    reset: "Redefinir",
  },
  templates: {
    title: "Templates",
    description:
      "Telas prontas compostas com componentes do SurfaceOne: dashboard, chat com IA, configurações, notas de reunião, login e cadastro, um formulário com validação, mensagens, um espaço de trabalho com duas barras laterais, um editor de markdown, mídia, finanças, um CRM, uma loja online, um quadro de sprint, um editor de fluxos de trabalho, uma documentação, um changelog e uma landing page.",
    lead: "Telas completas construídas apenas com o pacote. Copie-as como ponto de partida.",
    view: "Ver template",
    back: "Todos os templates",
    vueMissing: "Este template ainda não tem versão para Vue.",
    reactMissing: "Este template ainda não tem versão para React.",
    viewport: "Tamanho da tela",
    devices: {
      desktop: "Desktop",
      tablet: "Tablet",
      phone: "Celular",
    },
    items: {
      dashboard: {
        title: "Dashboard",
        description:
          "Um shell de app com barra lateral, cabeçalho de página, cards de estatísticas e uma tabela de dados.",
      },
      chat: {
        title: "Chat com IA",
        description:
          "Uma thread de assistente com mensagens, marcadores, sugestões e um compositor.",
      },
      settings: {
        title: "Configurações",
        description:
          "Preferências agrupadas com campos, interruptores, cards de escolha e um segredo.",
      },
      notes: {
        title: "Notas de reunião",
        description:
          "Uma gravação com player de áudio, transcrição e notas renderizadas.",
      },
      login: {
        title: "Login",
        description:
          "Um cartão de login com botões do Google, Apple e GitHub, formulário de e-mail e senha, validação e opção de manter conectado.",
      },
      signup: {
        title: "Cadastro",
        description:
          "Um cadastro em tela dividida com SSO, medidor de força da senha, regras em tempo real e termos.",
      },
      form: {
        title: "Validação de formulário",
        description:
          "Um formulário longo em seções com validação reativa, regras entre campos e um resumo de erros com links para cada campo.",
      },
      messages: {
        title: "Mensagens",
        description:
          "Uma caixa de mensagens diretas com lista de conversas pesquisável, balões, indicador de digitação e compositor.",
      },
      workspace: {
        title: "Duas barras laterais",
        description:
          "Um espaço de tarefas com uma barra de navegação recolhível à esquerda e uma barra de detalhes à direita.",
      },
      editor: {
        title: "Editor de markdown",
        description:
          "Um editor de documentos com lista de arquivos, barra de formatação, modos de escrita, dividido e pré-visualização, e salvamento automático.",
      },
      media: {
        title: "Mídia",
        description:
          "Um estúdio de gravação com controle de gravação, biblioteca de gravações, player de áudio, linha do tempo de capítulos e transcrição ao vivo.",
      },
      finances: {
        title: "Finanças",
        description:
          "Um panorama financeiro com seletor de período, números-chave, gráfico de fluxo de caixa, gastos por categoria, orçamentos, contas e tabela de transações.",
      },
      crm: {
        title: "CRM",
        description:
          "Um CRM de vendas com quadro do funil de negócios, visualização em lista, estatísticas do funil e painel de detalhes com registro de atividades.",
      },
      ecommerce: {
        title: "E-commerce",
        description:
          "Uma loja online com filtros por categoria, uma grade de produtos com avaliações e lista de desejos, uma visualização rápida do produto e um carrinho com quantidades, cupom de desconto e resumo do pedido.",
      },
      board: {
        title: "Quadro",
        description:
          "Um quadro de sprint no estilo do Jira com raias, cartões de tarefas com tipo, prioridade, story points e responsável, filtros rápidos, arrastar e soltar e um painel de detalhes.",
      },
      workflow: {
        title: "Fluxo de trabalho",
        description:
          "Um editor de automações: uma tela de nós com gatilhos, condições e ações, uma barra de desenho que pode ficar em qualquer borda, um minimapa, um inspetor e uma execução de teste.",
      },
      documentation: {
        title: "Documentação",
        description:
          "Uma página de documentação com navegação agrupada e busca, texto legível com um exemplo de código, um aviso em destaque e uma lista de passos, links anterior / próximo e um sumário “Nesta página” que acompanha a rolagem.",
      },
      changelog: {
        title: "Changelog",
        description:
          "As notas de versão de um produto numa única linha do tempo: versão e data ao lado de cada lançamento, um breve resumo e listas Adicionado / Melhorado / Corrigido, um filtro por tipo, um botão de inscrição e uma lista fixa de versões à esquerda para saltar diretamente para qualquer lançamento.",
      },
      landing: {
        title: "Landing page",
        description:
          "Uma landing page de produto feita com os blocos de página: um cabeçalho com menu móvel, um hero com um cartão de pré-visualização, uma secção de funcionalidades, planos de preços e um rodapé com colunas de links.",
      },
    },
  },
  changelog: {
    title: "Registro de alterações",
    description:
      "Cada versão do SurfaceOne, da mais recente para a mais antiga: novos componentes, correções e mudanças incompatíveis, com a data de cada versão.",
    eyebrow: "Changelog",
    heading: "Novidades do SurfaceOne",
    lead: "Cada versão do design system, da mais recente para a mais antiga. Os tokens, os componentes Angular, o servidor MCP e as skills compartilham uma única versão.",
    npm: "Instalar pelo npm",
    github: "Todas as versões no GitHub",
    latest: "Mais recente",
    englishNote: "As notas de versão são publicadas em inglês.",
    versions: "Versões",
    show: "Mostrar alterações",
    all: "Todas",
    features: "Novidades",
    fixes: "Correções",
    docs: "Documentação",
    breaking: "Alterações incompatíveis",
    empty: "Nenhuma versão com este tipo de alteração.",
  },
  notFound: {
    title: "Página não encontrada",
    description: "A página que você está procurando não existe.",
    back: "Voltar ao início",
  },
};
