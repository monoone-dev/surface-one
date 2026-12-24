import type { Messages } from "./en";

export const zh: Messages = {
  meta: {
    siteName: "SurfaceOne",
    tagline: "适用于 Angular、Vue 和 React 的沉稳、无障碍组件",
    description:
      "SurfaceOne 是一个面向 Angular、Vue / Nuxt 与 React / Next.js 的无障碍设计系统：70 多个组件系列、与框架无关的设计令牌、六套支持亮色与暗色的皮肤，以及完整覆盖 latin-ext 的字体。",
  },
  a11y: {
    skipToContent: "跳到主要内容",
    mainNav: "主导航",
    sectionNav: "本节导航",
    breadcrumb: "面包屑导航",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    language: "语言",
    colorMode: "颜色模式",
    externalLink: "（在新标签页中打开）",
    copyCode: "复制代码",
    codeSample: "{lang} 代码",
    copied: "已复制",
    onThisPage: "本页内容",
    preview: "实时预览",
  },
  nav: {
    home: "首页",
    components: "组件",
    guide: "指南",
    theme: "主题",
    templates: "模板",
    changelog: "更新日志",
    storybook: "Storybook",
    github: "GitHub",
  },
  colorMode: {
    system: "跟随系统",
    light: "亮色",
    dark: "暗色",
  },
  footer: {
    madeBy: "由 {brand} 打造。",
    license: "基于 MIT 许可证发布。",
    resources: "资源",
    project: "项目",
    changelog: "更新日志",
    contributing: "参与贡献",
  },
  home: {
    title: "SurfaceOne — 适用于 Angular、Vue 和 React 的设计系统",
    eyebrow: "现已支持 React 和 Next.js",
    heading: "使用 SurfaceOne 构建沉静、无障碍的界面",
    lead: "面向 Angular、Vue / Nuxt 与 React / Next.js 的 signal 优先组件、与框架无关的设计令牌，以及六套精心调校的明暗皮肤——默认无障碍，随时用于任何应用。",
    getStarted: "快速开始",
    browseComponents: "浏览组件",
    openStorybook: "打开 Storybook",
    installLabel: "安装",
    stats: {
      components: "个组件系列",
      symbols: "个组件和指令",
      skins: "套皮肤 × 亮色/暗色",
      locales: "种文档语言",
    },
    featuresTitle: "产品界面所需的一切",
    features: {
      tokens: {
        title: "令牌优先",
        body: "每一种颜色、圆角、间距和阴影都是 CSS 自定义属性。组件只读取令牌，从不使用硬编码值。",
      },
      skins: {
        title: "六套皮肤，两种模式",
        body: "Surface、Linen、Studio、Paper、Minimalist 和 Neumorphism 重新声明同一组令牌。亮色、暗色或跟随系统，只需一个属性即可切换。",
      },
      a11y: {
        title: "默认无障碍",
        body: "真正的按钮、遵循 WAI-ARIA 实践的 ARIA 模式、可见的焦点、减弱动效以及 AA 级对比度。",
      },
      signals: {
        title: "Signal 与无 Zone",
        body: "独立组件、OnPush、Signal 输入和模型。支持无 Zone 的 Angular 和服务端渲染。",
      },
      fonts: {
        title: "全面支持 latin-ext",
        body: "每款内置字体都附带 latin 和 latin-ext 子集，因此 ą、ł、ő、ř 和 ș 绝不会在单词中途回退到其他字体。",
      },
      frameworks: {
        title: "一套系统，三个框架",
        body: "令牌位于与框架无关的包中。Angular、Vue / Nuxt 和 React / Next.js 在同一基础上渲染相同的标记。",
      },
    },
    showcaseTitle: "组件一览",
    showcaseLead: "下方所有内容均来自真实的包，并以你所选的主题实时渲染。",
    ctaTitle: "用 SurfaceOne 交付你的下一个界面",
    ctaBody: "安装包，加载令牌，然后开始组合。",
    frameworks: {
      label: "框架",
      angular: "Angular",
      vue: "Vue / Nuxt",
      react: "React / Next.js",
      installStep: "安装",
      setupAngular: "在 angular.json 中加载样式",
      setupVue: "添加 Nuxt 模块（或在纯 Vue 中使用 SurfaceOne 插件）",
      setupReact: "在根布局（Next.js）或 main.tsx 中一次性导入样式",
      worksWith: "适用于",
    },
    previewLabel:
      "由 SurfaceOne 组件构建的实时预览：带迷你图的收入卡片、带角色的团队成员、通知开关以及 AI 聊天。",
  },
  components: {
    title: "组件",
    description:
      "按用途分组的全部 SurfaceOne 组件：布局、元素、表单、数据、导航、浮层、页面构建块、AI 聊天、编辑器、媒体和流程。",
    lead: "每个组件都有独立的入口点，因此应用只会打包它所导入的内容。",
    filterLabel: "筛选组件",
    filterPlaceholder: "按名称筛选…",
    filterClear: "清除筛选",
    noResults: "没有与“{query}”匹配的组件。",
    count: "{count} 个组件",
    categories: {
      layout: {
        name: "布局",
        description: "搭建界面结构：侧边栏、卡片和分隔线。",
      },
      element: {
        name: "元素",
        description: "小型构建块：按钮、徽章、提示和指示器。",
      },
      form: {
        name: "表单",
        description: "输入框、选择框、开关、滑块和选项控件。",
      },
      data: {
        name: "数据",
        description: "展示记录：表格、条目、列表和空状态。",
      },
      navigation: {
        name: "导航",
        description: "在层级结构中移动。",
      },
      overlay: {
        name: "浮层",
        description: "对话框、面板、菜单、工具提示和消息通知。",
      },
      page: {
        name: "页面",
        description: "路由的标题区和操作。",
      },
      chat: {
        name: "AI 聊天",
        description: "面向助手的会话、消息、气泡和状态标记。",
      },
      editor: {
        name: "编辑器",
        description: "渲染和编写 Markdown。",
      },
      media: {
        name: "媒体",
        description: "录制、播放、转录和时间线。",
      },
      flow: {
        name: "流程",
        description:
          "绘制图表和工作流：带连线的节点画布、控件、小地图和工具坞。",
      },
    },
    page: {
      import: "导入",
      usage: "用法",
      api: "API 参考",
      selector: "选择器",
      exportAs: "导出为",
      inputs: "输入",
      outputs: "输出",
      name: "名称",
      type: "类型",
      default: "默认值",
      required: "必填",
      twoWay: "双向",
      noInputs: "无输入。",
      openInStorybook: "在 Storybook 中打开",
      viewSource: "查看源码",
      previous: "上一个",
      next: "下一个",
      preview: "预览",
      code: "代码",
      framework: "框架",
      vueMissing: "暂无 Vue 组件。",
      vueReadme: "查看 Vue 包包含哪些内容",
      nuxtNote:
        "在 Nuxt 中，将 `@surface-one/vue/nuxt` 加入 `nuxt.config.ts` 的 `modules`：它会自动导入所有 `Sone*` 组件，因此上面的 import 可以省略。",
      reactMissing: "暂无 React 组件。",
      reactReadme: "查看 React 包包含哪些内容",
      availability: "可用框架",
      available: "可用",
      unavailable: "暂不可用",
      nativeAvailable: "React Native 中已提供此组件。",
      nativeMissing: "React Native 中暂未提供此组件。",
      nextNote:
        '在 Next.js 中，可直接在服务器组件中使用这些组件：包中带状态的组件已标记 `"use client"`。',
      kind: {
        component: "组件",
        directive: "指令",
        pipe: "管道",
      },
    },
    diagrams: {
      title: "图表",
      intro:
        "当应用把自己的 Mermaid 交给 SurfaceOne 后，`mermaid` 代码块会被绘制为图表；否则仍显示为代码块。请安装 11.15.0 或更高版本的 `mermaid`，并添加一次加载器。只有页面上出现图表时才会加载 Mermaid。",
      types:
        "可绘制：流程图、时序图、状态图、实体关系图、类图、思维导图和时间线。其他类型（如 `gantt` 和数值图表）、不允许的内容以及有错误的图表会显示源码并附简短说明。",
      safety:
        "源码按不可信内容处理：Mermaid 以 `strict` 模式运行，标签中不含 HTML；指令和样式语句会被移除；任何可能加载文件的内容都会被拒绝；绘图在进入页面前还会再次清理。在编辑器中，图表保持为可编辑代码，并在预览中绘制。",
      native:
        "React Native 没有 `sone-markdown`：请在自己的 Markdown 视图中用 `SoneMermaidDiagram` 处理 `mermaid` 代码块。Mermaid 需要 DOM，因此要传入一个画布——在手机上是包裹 `SoneDiagramDomCanvas` 的 Expo DOM 组件（需安装 `mermaid` 和 `dompurify`）。",
    },
    entries: {
      sidebar:
        "可折叠的应用侧边栏，包含头部、分组、菜单、徽章、导轨和内嵌内容区——Angular 版的 shadcn/ui Sidebar。",
      card: "将相关内容组合在一起的容器，包含头部、标题、描述、操作、内容和底部等部分。",
      separator: "内容之间一像素宽的细线，可水平或垂直，可为装饰性或语义性。",
      "scroll-area":
        "使用令牌颜色细滚动条并保留浏览器原生滚动的滚动容器——支持纵向、横向或双向，内容溢出时可通过键盘聚焦，并可选边缘渐隐。",
      resizable:
        "并排或上下堆叠、之间带有拖动柄的面板——可拖动，也可按 WAI-ARIA 窗口分隔器的键盘操作，支持最小和最大尺寸、可折叠面板、双向绑定的尺寸以及可选的保存。",
      collapsible:
        "通过触发器显示和隐藏区域，并保持 aria-expanded 与 aria-controls 同步。",
      disclosure: "遵循 WAI-ARIA Disclosure 模式的渐进式展开区块。",
      accordion:
        "纵向堆叠的区块，可一次展开一个或多个以显示或隐藏内容，遵循 WAI-ARIA Accordion 模式。",
      breadcrumb:
        "从首页到当前页面的链接路径，包含分隔符、折叠项的省略号以及可配合路由使用的链接。",
      "navigation-menu":
        "站点导航：nav 中的链接和触发器，每个触发器可通过点击、悬停或键盘展开一个链接面板；使用展开按钮和真正的链接，而不是 ARIA 菜单。",
      "app-bar":
        "屏幕顶部栏：返回按钮或链接、作为真正标题的标题及副标题，以及末尾的操作，置于可吸顶并避开刘海的 header 中。",
      "tab-bar":
        "移动端风格的底部导航：带图标和当前标签文字的链接或按钮，可为悬浮胶囊或通栏，并避开主屏幕指示条。",
      rail: "页面旁的一列窄图标按钮，用于应用级位置：当前位置凸起显示，带提示文字以及“进行中”“需关注”“正常”徽标。",
      "tab-strip":
        "桌面窗口的文档标签：每个标签带状态圆点和简短备注，有关闭和新建标签按钮，可用方向键切换，用 Delete 或 ⌘W 关闭。",
      mark: "应用或来源标记：一个小圆角方块，采用十二种色调之一的渐变和白色图形，可用预设尺寸或任意尺寸。",
      pagination:
        "带有上一页和下一页按钮的分页导航，标出当前页并以省略号代替跳过的页面——既可自由组合链接，也可使用按页数驱动的现成组件。",
      alert: "用于重要信息的提示框，包含标题、描述、操作和五种色调。",
      avatar: "用户头像，支持首字母回退，未登录时显示通用图标。",
      "avatar-group":
        "重叠排列的头像，其余以“+N”表示：带图片或姓名首字母的人员，或子头像，数量由 max 限制，组成一个有名称的分组。",
      badge: "用于状态、计数或标签的紧凑标签，提供六种变体和四种状态色。",
      banner: "带前置图标的单行状态提示；错误和警告会通知给屏幕阅读器。",
      "bar-chart":
        "用于短序列的柱状图，带刻度标签、悬停和聚焦时的提示、方向键导航，以及供屏幕阅读器使用的隐藏数据表。",
      "line-chart":
        "按类别或时间展示一个或多个序列：直线或平滑曲线、取整刻度的数值轴、数据点、图例和提示框，支持漫游焦点和隐藏的数据表。",
      "area-chart":
        "以填充区域绘制的序列，可重叠或堆叠，沿用折线图的坐标轴、图例、提示框、漫游焦点和隐藏数据表。",
      "donut-chart":
        "以圆环展示整体的各个部分：每部分一个扇段，中心显示总计，图例附带数值，可悬停或用方向键逐段浏览。",
      "bar-list":
        "带标签的横向条形排行列表，数值显示在旁边，可按最大值或总和缩放；标签可使用任意模板。",
      button:
        "唯一的按钮组件：六种变体、四种文字尺寸和四种方形图标尺寸，另含按钮组。",
      icon: "以 currentColor 绘制的内联 SVG 图标——无需图标字体，也无需额外请求。",
      kbd: "键盘按键与组合键。",
      logo: "随颜色模式切换的 SurfaceOne、IndexOne 和 Ivy 标志。",
      progress:
        "线性进度条，支持确定与不确定状态，带有无障碍的 progressbar 角色。",
      "download-progress": "带实时说明文字和可选取消操作的进度条。",
      meter: "分段指示器，用于准确度或速度等粗粒度的序数量。",
      skeleton: "内容加载时由宿主决定尺寸的脉动占位符。",
      sparkline:
        "单个拉伸 SVG 中的迷你折线、面积、柱状或热力图，无坐标轴；默认仅作装饰，也可作为带朗读摘要的图像。",
      spinner: "以 currentColor 绘制、可任意尺寸的旋转加载器。",
      "status-dot": "语义色调的小圆形状态点，可选脉动效果和无障碍名称。",
      input:
        "字段、标签、描述、错误信息以及带附加项的输入组——由系统统一样式的原生输入框。",
      "image-picker":
        "覆盖原生文件输入框的可点按图片字段：先是虚线占位区，然后是带更换和移除按钮的预览，值为所选文件或已存储图片的 URL。",
      select: "作为表单控件的原生选择框，选项通过内容投影提供。",
      calendar:
        "用于选择单个日期、日期范围或多个日期的月历网格，支持 WAI-ARIA 日期网格按键、最小和最大日期、禁用日期以及 Intl 月份名称。",
      "date-picker":
        "显示日期的按钮，在弹出层中打开日历，可选择单个日期或日期范围，作为表单控件并使用 Intl 格式化。",
      combobox:
        "输入时筛选选项列表的文本框，支持分组、空状态、以标签形式多选以及 WAI-ARIA 组合框按键，可作为表单控件。",
      checkbox:
        "原生复选框，支持不确定状态，通过字段与标签配对，适用于表单和“全选”列表。",
      "radio-group":
        "一组共享名称和取值的原生单选按钮，支持方向键和单一 Tab 停靠点，可用作表单控件。",
      switch: "可用作表单控件的开关，提供两种尺寸。",
      slider: "带强调色填充和圆形滑块的范围滑块，可用作表单控件。",
      "power-slider": "离散档位的范围控件，拖动时预览，松开时提交。",
      segmented: "根据数据渲染的单选分段控件——即“亮色 / 暗色 / 跟随系统”模式。",
      "toggle-group": "切换按钮、切换按钮组和标签页，支持漫游焦点和各种方向。",
      "choice-card":
        "整张卡片即为选项的富单选卡片，只占一个 Tab 停靠点，支持方向键导航。",
      "secret-field":
        "输入、保存和清除 API 密钥等机密信息，并显示已设置 / 未设置状态。",
      "copy-button":
        "将值复制到剪贴板，并短暂显示“已复制”确认，屏幕阅读器也会播报。",
      "input-otp":
        "一次性验证码输入：一个真实的输入框绘制成多个独立格子，因此粘贴、自动填充和屏幕阅读器都能直接使用。",
      "password-input":
        "带显示 / 隐藏切换按钮的密码输入框，可作为表单控件使用。",
      stepper:
        "以圆点或编号步骤显示多步骤流程的进度，并附带“第 x 步，共 y 步”计数。",
      rating:
        "评分星级——只读时为可显示小数的图像，可交互时为可用键盘评分的单选组，可作为表单控件。",
      textarea:
        "采用皮肤外观的原生多行输入框：在最少与最多行数之间自动调整高度，支持无效状态，并带有会播报剩余字符数的字数统计。",
      "file-upload":
        "包裹原生文件输入框的拖放区：点击或拖入文件，按可接受的类型、大小和数量上限进行校验，然后列出每个文件的大小、图片预览和移除按钮。",
      "input-number":
        "带减号和加号按钮的数字输入框——支持方向键、Page Up / Down 和 Home / End 的 spinbutton，限制在 min 与 max 之间，可作为表单控件。",
      flow: "用于图表和工作流的节点画布——可拖动的节点、带标签的曲线连线、连接点、平移和缩放、控件和小地图。",
      dock: "停靠在画布上、下、左或右边缘的绘图工具栏，支持方向键导航和提示。",
      confirm:
        "就地显示的确认，而不是模态框：标题、说明和错误，先“取消”后“确认”，焦点落在操作上，Esc 取消，并带忙碌状态。",
      "search-field":
        "带放大镜图标和清除按钮的搜索框；Enter 提交，Esc 清除，可作为表单控件。",
      "collapsible-section":
        "可折叠的带标题区块：带箭头、副标题和计数的标题按钮，内容在下方。",
      "filter-chips":
        "根据数据生成的单选筛选按钮，可呈现为标签或选项卡，每个选项带计数，支持方向键导航。",
      "section-heading":
        "区块的标题行：真正的 h2 到 h4，可访问名称仅为标题（可选计数在其后朗读），末尾放操作。",
      "load-more":
        "分页列表末尾的“显示更多”按钮，显示剩余数量、加载状态，出错后可重试。",
      "tag-input":
        "以可移除的标签块输入标签：按 Enter 或逗号添加，按退格键删除最后一个，可作为表单控件使用。",
      table: "由列模板定义的紧凑数据表格，支持标题和空状态。",
      "data-table":
        "基于 Table 的数据驱动表格：可排序的列、全局筛选、分页、复选框行选择、列显示菜单，以及加载和空状态。",
      carousel:
        "基于 scroll-snap 轨道、无任何依赖的幻灯片：上一张与下一张按钮、可选圆点、滑动与方向键、循环、每屏多张，以及在悬停和聚焦时暂停的可选自动播放，遵循 WAI-ARIA Carousel 模式。",
      item: "由媒体、标题、描述和操作组成的行——适用于列表和设置页。",
      "empty-state": "说明空视图的原因，并提供下一步操作。",
      graph:
        "画布上的交互式网络图：力导向、聚类和分层布局，平移与缩放，键盘导航以及节点列表。",
      "source-list":
        "带标题的来源列表，以标签或行展示，并带有“显示更多”切换。也可折叠为一个带堆叠标记和数量的标签，点击即可打开列表。",
      "chart-legend": "颜色色块和图表图例，图例项可切换系列的显示与隐藏。",
      "stacked-bar":
        "将一根条形拆分为整体的各个部分，可选显示剩余轨道和图例，并为读屏软件生成摘要。",
      stat: "以描述列表呈现的关键数字——标签、数值、提示和趋势，可显示为卡片、内嵌块或简洁的行内排列。",
      command:
        "可搜索的命令列表与命令面板——组合框输入、键盘高亮选项、分组和内置筛选。",
      tree: "为树形行提供键盘导航——方向键、展开与折叠、输入跳转和单一 Tab 停靠点，遵循 WAI-ARIA tree 模式。",
      "tree-row": "文件树中的一行，支持缩进、展开切换、选中和操作。",
      dialog:
        "模态对话框和警告对话框，支持焦点管理以及按 Escape 键或点击遮罩关闭。",
      sheet: "停靠在窗口任意边缘的模态面板。",
      drawer:
        "可滑动关闭的 Sheet：从底部或任意边缘滑出的面板，带拖动柄、滑动关闭和可选的停靠点，并保留 Sheet 的焦点陷阱、Esc 键和遮罩。",
      menu: "下拉菜单，支持分组、标签、快捷键、复选和单选项以及子菜单。",
      "context-menu":
        "沿用菜单家族的菜单项、子菜单和键盘操作，在需要的位置打开：右键点击时出现在指针处，长按时出现在手指下，也可用上下文菜单键或 Shift+F10 打开。",
      menubar:
        "由菜单家族构建的桌面风格菜单栏：只占一个 Tab 停靠点，方向键在菜单之间及相邻菜单中移动，一旦有菜单打开，悬停即可切换。",
      popover:
        "锚定在触发器旁的非模态面板，可放在任意一侧，打开时获得焦点，按 Escape 或点击外部即关闭。",
      "hover-card":
        "为链接提供的预览卡片：悬停或键盘聚焦并稍作延迟后显示，指针停留在链接或卡片上时保持打开；非模态，在触摸屏上轻点即可打开。",
      "row-menu": "用于行级操作的省略号下拉菜单，处理外部点击和键盘交互。",
      tooltip:
        "用于纯图标控件的悬停和聚焦工具提示，可位于任意一侧，可选带箭头。",
      toaster: "可堆叠的消息通知，支持操作和关闭——队列由应用自行管理。",
      "page-header": "路由的标题区，包含眉标、标题、描述和操作。",
      "page-actions": "文档页面的头部操作：状态、主控件和溢出菜单。",
      "page-hero":
        "落地页的开场区块：眉题、作为真正标题的标题、描述和行动号召链接，媒体位于旁边或下方，左右可互换。",
      "page-section":
        "落地页的一个区块：图标、眉题、作为真正标题的标题、描述、带图标和链接的功能网格，以及位于旁边或下方的媒体。",
      "pricing-plan":
        "定价页的方案：带徽章的标题、价格（被折扣价替代时显示删除线）及计费周期、带对勾的功能列表、行动号召和条款，并可突出显示其中一个方案。",
      "page-footer":
        "网站页脚：你的品牌、位于具名导航中的带标题链接栏，以及包含版权信息和自定义内容的底部行，置于 footer 元素中。",
      "page-site-header":
        "网站页头：徽标、导航和操作，窄屏时由菜单按钮在 Sheet 面板中打开导航，置于可吸顶的 header 中。",
      chat: "完整的聊天结构：面板、会话、消息、输入框、提交、建议和正在输入指示器。附件以可移除的小卡片显示在输入框上方。",
      terminal:
        "以终端呈现的智能体对话：等宽日志中你的消息醒目突出，工具活动低调呈现，实时状态显示谁在工作、已工作多久，并附带输入提示符。",
      "agent-chat":
        "以聊天呈现的同一场智能体对话：你的消息位于强调色气泡中，智能体显示在各自头像下，工具活动低调呈现，附带实时工作状态和输入框。可与 Terminal 逐个部件互换。另有带答案行和数字快捷键的智能体提问，以及可折叠的“思考了 N 秒”行。",
      "chat-history":
        "已保存的助手对话：按标题筛选、打开对话，并在侧边栏中按时间分组，包含加载、空状态和错误状态。",
      message: "会话中的一条记录：头像、头部、气泡和底部，可起始或末尾对齐。",
      bubble: "消息的对话气泡，提供 default、secondary、muted 和 ghost 变体。",
      marker: "会话中的状态行，例如“正在思考…”或“已搜索 4 条笔记”。",
      markdown:
        "将 GitHub 风格的 Markdown 渲染为正文，并通过工具栏、实时预览和分屏视图进行编辑。Mermaid 代码块可绘制为图表。",
      "audio-player": "精简的录音播放器，支持跳转、进度、时间和播放速度。",
      recording:
        "用于录制界面的录制按钮、麦克风开关、音量表、状态球、计时器、录制指示器和处理状态。",
      "speaker-chip":
        "根据转录中的一个发言人键，显示带角色配色的头像缩写和发言人名称。",
      transcript: "按发言轮次分组、点击即可跳转的转录文本。",
      "side-panel":
        "停靠在页面旁边的面板，包含标题栏、标题、操作、关闭按钮和可滚动的内容区。",
      "floating-bar":
        "在录制就绪、进行中或处理中时悬浮于所有应用之上的胶囊条，带有关闭按钮。",
      "live-transcript": "正在进行的录制的字幕日志。",
      timeline:
        "在同一时间刻度上的区块泳道和章节条带，带有播放头、章节和图例。",
    },
  },
  guide: {
    title: "指南",
    description: "了解如何在 Angular 应用中安装、定制主题和使用 SurfaceOne。",
    pages: {
      introduction: {
        title: "简介",
        description:
          "SurfaceOne 是什么、基于什么构建，以及各个包如何协同工作。",
        blocks: [
          {
            p: "SurfaceOne 是 IndexOne 背后的设计系统，已提取为任何应用都能使用的包。它基于 **shadcn/ui** 的约定构建，通过 **spartan/ui** 的结构移植到 Angular，所有值都来自设计令牌。",
          },
          { h2: "包" },
          {
            list: [
              "`@surface-one/tokens` —— 与框架无关的 CSS：令牌、六套亮色与暗色皮肤、强调色以及 latin-ext 字体。",
              "`@surface-one/angular` —— 组件。每个组件系列都有独立的入口点，例如 `@surface-one/angular/button`。",
            ],
          },
          {
            p: "`@surface-one/vue` 将同样的组件带到 Vue 3 和 Nuxt（配合 `@surface-one/vue/nuxt` 模块），`@surface-one/react` 则带到 React 19 和 Next.js。它们都共享 `@surface-one/tokens`，因此同一主题在所有框架中的外观完全一致。",
          },
          {
            p: "`@surface-one/react-native` 将它们带到 iOS 和 Android，使用为 React Native 解析好的同一套令牌。参见 [React Native](/guide/react-native)。",
          },
          { h2: "基于 spartan/ui、shadcn/ui 和 Nuxt UI 构建" },
          {
            list: [
              "**spartan/ui**（ng-spartan）—— Angular 结构：以指令为先的部件、输入名称和行为。",
              "**shadcn/ui** —— 视觉核心：变体、尺寸，以及我们的皮肤所基于的样式。",
              "**Nuxt UI** —— 文档：组件分类、模板、MCP 服务器和智能体技能。",
            ],
          },
          { h2: "原则" },
          {
            list: [
              "**只用令牌。** 组件使用 `var(--token)`；皮肤只重新声明令牌，从不派生组件的分支。",
              "**原生优先。** 按钮就是 `<button>`，选择框就是 `<select>`。ARIA 用于弥补原生 HTML 的不足。",
              "**Signal 与无 Zone。** 独立组件、OnPush、Signal 输入、模型和输出。",
              "**一层玻璃上的不透明岛屿。** 内容始终位于不透明的表面上；只有应用外框露出绘制的背景，且没有任何模糊——沉静的界面外观，克制的强调色。",
            ],
          },
          { h2: "命名" },
          {
            p: "所有元素选择器都以 `sone-` 开头（`<sone-dialog>`、`<sone-switch>`），所有属性指令都以 `sone` 开头（`button[soneBtn]`、`[soneCard]`）。TypeScript 符号以 `Sone` 开头。",
          },
          {
            note: "想查看组件的每一种状态？[Storybook](/storybook/) 会通过实时控件渲染每一种状态。",
          },
        ],
      },
      installation: {
        title: "安装",
        description: "只需三步，即可将 SurfaceOne 添加到 Angular 22 应用中。",
        blocks: [
          { h2: "1. 安装包" },
          { code: "install" },
          {
            p: "Markdown 入口点还需要其可选的对等依赖（`marked`、`dompurify` 以及 `@codemirror/*` 包）。只有在导入 `@surface-one/angular/markdown` 时才需要安装它们。只有需要[图表](/components/markdown)时才安装 `mermaid`。",
          },
          { h2: "2. 加载样式" },
          {
            p: "将令牌和组件样式表添加到构建目标的 `styles` 数组中，令牌放在最前面：",
          },
          { code: "angularJson" },
          {
            p: "组件样式特意设为全局：大多数部件通过内容投影或传送门渲染，模拟封装无法作用到这些位置。",
          },
          { h2: "3. 启用本地化" },
          {
            p: "组件使用 `$localize` 标记其内置字符串（例如“关闭”），因此请添加该 polyfill：",
          },
          { code: "localize" },
          { h2: "使用组件" },
          { code: "usage" },
          { p: "接下来，在[主题](/theme)页面中选择皮肤和颜色模式。" },
        ],
      },
      "react-native": {
        title: "React Native",
        description:
          "在 React Native 或 Expo 应用中使用 SurfaceOne 组件，采用同一套令牌和皮肤。",
        blocks: [
          {
            p: "`@surface-one/react-native` 将组件带到 iOS 和 Android。只要在手机上适用，它就沿用与 React 包相同的 `Sone*` 名称和相同的 props，并为屏幕阅读器提供相同的角色、名称和状态。React Native 没有 CSS，因此每个令牌都会针对每种皮肤、颜色模式和强调色预先解析，再由 provider 将这些值传给每个组件。",
          },
          { h2: "1. 安装包" },
          { p: "在 Expo 应用中（SDK 53 或更高版本）：" },
          { code: "installExpo" },
          {
            p: "在纯 React Native 应用中（0.78 或更高版本，启用 New Architecture）：",
          },
          { code: "installReactNative" },
          { h2: "2. 用 provider 包裹应用" },
          { code: "reactNativeProvider" },
          {
            list: [
              "`skin` —— `surface`、`linen`、`studio`、`paper`、`minimalist` 或 `neumorphism`，从 `@surface-one/react-native/skins` 导入。每种皮肤都是独立的模块，因此应用只会打包它用到的皮肤。",
              "`colorMode` —— `light`、`dark` 或 `system`（默认值，跟随设备设置）。",
              "`accent` —— `blue`、`teal`、`green`、`orange` 或 `pink`；省略时使用皮肤自带的强调色。",
              "`tokens` 用于覆盖单个值，`messages` 用于翻译内置字符串。",
            ],
          },
          {
            p: "provider 是可选的：没有它时，组件以 Minimalist 皮肤、浅色模式和英文渲染。",
          },
          { h2: "在自己的视图中使用令牌" },
          {
            p: "每个令牌都保留其 CSS 名称的 camelCase 形式（`--surface-raised` → `surfaceRaised`，`--space-4` → `space4`）。颜色是字符串，长度是以 dp 为单位的数字，阴影是 `boxShadow` 字符串：",
          },
          { code: "reactNativeTokens" },
          { h2: "字体" },
          {
            p: "默认情况下，组件使用平台字体。要使用皮肤的字体系列，请先加载它们，再设置 `fonts`：",
          },
          { code: "reactNativeFonts" },
          { h2: "与 Web 的区别" },
          {
            list: [
              "`onPress` 取代 `onClick`，`style`（最后合并）取代 `className`。",
              "按下状态取代悬停状态。焦点环在键盘聚焦时显示。",
              "对话框和底部面板是原生模态框：点击遮罩或按下 Android 返回键即可关闭。",
              "文本继承其所在组件：按钮或徽章中的字符串会成为它的标签，`SoneText` 和 `SoneIcon` 会沿用周围的颜色和大小。",
              "设备的“减弱动态效果”设置会停止加载指示器、骨架屏和过渡动画。",
            ],
          },
          {
            note: "已覆盖表单、浮层、展示和数据组件。仅限 Web 的组件系列（sidebar、菜单、工具提示、表格、markdown、flow、AI 聊天和编辑器）不在其列。`mermaid` 代码块可使用 `SoneMermaidDiagram`。",
          },
        ],
      },
      theming: {
        title: "主题定制",
        description: "用三个属性切换皮肤、颜色模式和强调色，并可覆盖任意令牌。",
        blocks: [
          { p: "`<html>` 上的三个属性驱动整个系统：" },
          {
            list: [
              "`data-skin` —— `surface`、`linen`、`studio`、`paper`、`minimalist` 或 `neumorphism`。",
              "`data-theme` —— `light`、`dark` 或 `system`（不设置该属性时同样跟随系统）。",
              "`data-accent` —— `blue`、`teal`、`green`、`orange` 或 `pink`；不设置该属性时使用皮肤自带的强调色。",
            ],
          },
          { code: "themeAttributes" },
          { h2: "避免主题闪烁" },
          {
            p: "在 `index.html` 中用一小段内联脚本，在首次绘制前设置这些属性：",
          },
          { code: "themeScript" },
          { h2: "覆盖令牌" },
          {
            p: "每一项视觉决策都是一个自定义属性。在同一选择器下重新声明它，即可全局生效：",
          },
          { code: "overrideTokens" },
          { p: "在[主题](/theme)页面上实时查看所有令牌。" },
        ],
      },
      utilities: {
        title: "工具类",
        description: "随组件样式表一起提供的全局布局与文本辅助类。",
        blocks: [
          {
            p: "`@surface-one/angular/styles.css`（以及 `@surface-one/vue/styles.css`、`@surface-one/react/styles.css`）包含几个全局辅助类，让应用不必在每个组件里重复编写相同的 flex 容器和文本样式。所有取值都是令牌。",
          },
          { h2: "布局" },
          {
            list: [
              "`.stack` — 纵向 flex 排列；间距 `--space-3`。",
              "`.cluster` — 可换行、垂直居中的标签或按钮行；间距 `--space-2`。",
              "`.row` — 不换行的居中行；`.row-between` 把两端推开。间距 `--space-2`。",
              '在任意一个上加 `data-gap="1"` … `"8"`，即可选用 `--space-1` … `--space-8` 档位。',
            ],
          },
          { code: "layoutUtilities" },
          { h2: "文本" },
          {
            list: [
              "`.text-hint` — 控件或空状态下方的补充说明：次要文字颜色、`sm`、常规行高、无外边距。",
              "`.text-caption` — 小字注释：弱化的文字颜色、`xs`。",
              "`.truncate` — 单行显示，超出部分用省略号截断；`min-width: 0` 让它能在 flex 或 grid 轨道中收缩。",
              "`.list-reset` — 去掉项目符号、外边距和内边距的 `<ul>` / `<ol>`。",
              "此外还有 `.text-secondary`、`.text-muted`、`.text-success`、`.text-danger`、`.section-label` 和 `.sr-only`。",
            ],
          },
          { code: "textUtilities" },
          {
            note: "这些都是普通的类名。如果你的应用已经把 `.row` 或 `.stack` 用于其他用途，全局规则同样会作用于那里——请重命名你自己的类，或留意它所设置的属性。",
          },
          { h2: "样式规则" },
          {
            p: "`@surface-one/stylelint-config` 把“只用令牌”的规则变成 lint。它只使用 stylelint 的内置规则，检查 `.css`、`.scss` 文件以及 `.vue` 文件中的 `<style>` 块，每条提示都会给出应改用的令牌：",
          },
          {
            list: [
              "不用原始颜色——不写十六进制、颜色名或 `rgb()` / `hsl()` / `oklch()`。请使用主题令牌，例如 `var(--text-primary)`，或用基于令牌的 `color-mix()` 调出色调；`transparent` 和 `currentColor` 仍可使用。",
              "`gap`、`padding`、`margin`、`border-radius`、`box-shadow`、`font-size` 和 `letter-spacing` 中不写原始 `px`：请使用 `--space-*`、`--radius-*`、`--shadow-*`、`--font-size-*` 和 `--tracking-*`。`0` 可以使用，结构性尺寸（`width`、`height`、`min-*`、`max-*`、`inset`）保留像素值。",
              "`z-index` 使用 `--z-*` 层级——`var(--z-raised)`、`var(--z-dropdown)`、`var(--z-modal)` ……——或在某一级上下相差一步：`calc(var(--z-raised) + 1)`。",
              "细线写作 `var(--border-width-thin) solid`，而不是 `1px solid`。",
              "`backdrop-filter` 只用于皮肤的遮罩：`blur(var(--scrim-blur))`。",
              "时长来自 `--transition`、`--transition-fast` 和 `--duration-*` 各级，不写原始的 `ms` 或 `s`。",
            ],
          },
          { code: "stylelintInstall" },
          { code: "stylelintConfig" },
          {
            p: "只豁免定义你自己令牌的文件。当某个原始值确实是结构性的，只屏蔽那一行并写明原因——没有原因的屏蔽，或没有屏蔽任何问题的屏蔽，同样会报错：",
          },
          { code: "stylelintDisable" },
        ],
      },
      fonts: {
        title: "字体",
        description: "自托管的可变字体，包含 latin 和 latin-ext 子集。",
        blocks: [
          {
            p: "`@surface-one/tokens` 内置了其引用的所有字体——Inter、Geist、Geist Mono、Figtree、DM Sans、JetBrains Mono、Schibsted Grotesk 和 Source Serif 4——均为自托管的 WOFF2 可变字体，不从任何 CDN 加载。",
          },
          { h2: "latin-ext 是必需的" },
          {
            p: "每个字体系列都提供两个文件：**latin** 和 **latin-ext**。仅 latin 子集不包含 ą、ć、ę、ł、ń、ś、ź、ż（以及 ő、ř、ș 等），浏览器会在单词中途改用系统字体绘制这些字形。借助 `unicode-range` 拆分，页面只有在渲染这些字符时才会下载 latin-ext 文件。",
          },
          { code: "fontFace" },
          { p: "中文和日文文本会通过各字体栈回退到平台自带的 CJK 字体。" },
          { h2: "添加字体" },
          {
            p: "新字体系列必须同时提供两个子集才会被接受。将两个 WOFF2 文件添加到 `packages/tokens/fonts/`，并在 `fonts.css` 中添加一对 `@font-face` 规则。",
          },
        ],
      },
      accessibility: {
        title: "无障碍",
        description:
          "SurfaceOne 如何满足 WCAG 2.2 AA，以及哪些仍需由你的应用负责。",
        blocks: [
          {
            p: "SurfaceOne 以 **WCAG 2.2 AA 级**为目标。组件遵循 WAI-ARIA 创作实践，本文档站点的每个页面都在亮色和暗色模式下使用 axe-core 进行测试。",
          },
          { h2: "组件负责的部分" },
          {
            list: [
              '优先使用原生元素——`<button>`、`<select>`、`<input type="checkbox">`——从而天然获得键盘和屏幕阅读器支持。',
              '实现 ARIA 模式：展开收起（`aria-expanded`、`aria-controls`）、只有一个 Tab 停靠点并支持方向键的单选组、菜单、可锁定并恢复焦点的对话框，以及带有数值的 `role="progressbar"`。',
              "在每个可交互部件上显示可见的焦点环（`--focus-ring`）。",
              "遵循 `prefers-reduced-motion`，并确保每套皮肤的文本对比度不低于 4.5:1。",
            ],
          },
          { h2: "应用负责的部分" },
          {
            list: [
              "为每个纯图标按钮提供 `aria-label`。",
              "为每个表单控件添加标签——使用 `soneFieldLabel` 或 `<label for>`。",
              "设置 `<html lang>`，并为每个路由设置有意义的文档标题。",
              "播报重要的异步结果，例如使用 toaster 或实时区域。",
            ],
          },
        ],
      },
      "design-rules": {
        title: "设计规则",
        description:
          "基于 SurfaceOne 的好界面是什么样的：IndexOne 遵循的规则，适用于每个应用。",
        blocks: [
          {
            p: "令牌和组件让每个应用拥有相同的部件。这些规则说明如何组合它们，让任何 MonoOne 应用中的界面读起来都一样。规则来自 IndexOne，Surface 皮肤的设计就是为了让它们易于遵守。",
          },
          { h2: "每个界面必须做到" },
          {
            list: [
              "**一个问题。** 构建界面之前，用一句话写下它要回答的问题。界面上最大的元素回答它。",
              "**数据优先。** 第一个真实对象（一行、一条笔记、一个答案）出现在 1440×900 窗口的上部 30% 以内。搜索、筛选、标签页和标题共享这块空间，暂时没人需要的控件放进菜单。",
              "**主要任务一键可达。** 给它命名，并让它成为界面上唯一的实心按钮。",
              "**真实的词语。** 使用人们工作中用的词。内部状态永远不出现在界面上。",
              "**真实的状态。** 每个界面都有空、加载、错误和无权限状态。禁用的控件保持可读，并说明为什么被禁用。",
            ],
          },
          { h2: "应避免的做法" },
          {
            list: [
              "**每个分区都用加宽字距的大写标签。** 使用句子格式，12–14 px，灰色。每个界面最多一个大写标签。",
              "**工程术语**，例如 “Synced to sequence 12”。说出用户得到的结果：“已是最新”。",
              "**用示例公司做占位符。** 在字段上方放标签；占位符只展示格式。",
              "**一排同样的描边按钮，其中夹着破坏性操作。** 一个主要操作，其余更低调。破坏性操作放在最后、单独放置，并写明其后果。",
              "**状态胶囊旁边是不同高度的按钮。** 一行只用一种控件高度：状态在左，操作在右。",
              "**对话框里卡片套卡片。** 一个分区就是一个标题加一个面板。面板里不再套面板。",
              "**着色方块里的图标，或高饱和度胶囊。** 使用普通的 16 px 灰色图标或不用图标；胶囊使用浅色底和同色系的深色文字。",
              "**每一行都显示相同的状态。** 只有当状态异常或需要处理时才显示。",
              "**日期和时长用等宽字体。** 使用正文字体并启用等宽数字。等宽字体只用于 ID、密钥和代码。",
              "**为了显示详情而截断名称。** 名称优先；详情放进提示或第二行。",
              "**按对象类型使用彩色图标。** 使用一套灰色图标。颜色只标示状态或需要处理的事项。",
              "**界面框架先于数据。** 见上文“数据优先”。",
              "**静止时就有粗重的强调色光环。** 强焦点环只用于键盘焦点；字段静止时保持安静。",
              "**标签中使用长破折号。** 标签要短：“你的引擎”，而不是“高级 — 你自己的云引擎”。",
            ],
          },
          { h2: "设置" },
          {
            list: [
              "一个视图覆盖一个领域，它的名称就是标题。",
              "每个分区是一个标题、一行说明和一个由细线分隔各行的面板。",
              "每个视图只用一种保存方式：每个控件自动保存，或每个面板一个保存按钮。两者不可兼用。",
              "展示设置会带来什么，例如文本去向或由哪个引擎回答。",
              "隐藏在此处不适用的选项。",
            ],
          },
          { h2: "文字、颜色与表面" },
          {
            list: [
              "标题为 18–24 px。任何文字不小于 11 px。",
              "颜色用于数据、状态和唯一的主要操作，而不是界面框架。",
              "每个表面只用边框或阴影之一，不可兼用。只有浮起的元素才有阴影。",
              "背景、按钮、卡片和文字上不用渐变、玻璃或光晕。唯一的例外是窗口玻璃后的绘制背景，内容从不直接放在上面。",
              "表格和列表依靠细线和对齐：不用斑马纹或表头色带，数字右对齐。",
              "示例数据看起来真实且数字对得上。不要 Acme、Lorem ipsum 或张三。",
            ],
          },
          { h2: "展示界面之前" },
          {
            p: "对照 1440 和 1024 px 的截图，书面回答：",
          },
          {
            list: [
              "最大的元素是否回答了界面的问题，并且最先被读到？",
              "每个区块是否共享界面的左右边缘？有没有空白带或被拉伸的卡片？",
              "颜色是否只用于数据、状态和主要操作？",
              "这里有没有内部用语或工程术语？",
              "这个界面上是否出现了应避免的做法？",
            ],
          },
          {
            p: "修复最糟的三处后再看一遍，最多三轮。",
          },
          { h2: "参考产品" },
          {
            p: "把界面与其工作类型对应的产品比较。借鉴它们如何排序、分配权重和留白；不要照搬品牌。令牌和组件仍由 SurfaceOne 提供。",
          },
          {
            list: [
              "**Linear** — 列表、行、状态、设置，保持界面框架安静。",
              "**ClickUp** — 工作区与空间层级，在同一批条目的不同视图间切换。",
              "**Claude Desktop** — 对话：消息流、输入框、来源、对话列表。",
              "**Codex desktop** — 可见的工作步骤、长时间任务、对话列表。",
            ],
          },
          {
            note: "这些规则改编自 Taste Skill 的应用界面规则（MIT，`github.com/Leonxlnx/taste-skill`）。其背后的取值——统一 12 px 圆角、安静的行、唯一的实心操作——是 Surface 皮肤的默认值；参见[主题](/theme)。",
          },
        ],
      },
      i18n: {
        title: "国际化",
        description: "翻译内置字符串，并支持各种文字。",
        blocks: [
          {
            p: "组件本身包含的文本很少，所有内置字符串（“关闭”“显示更多”“正在下载…”）都用 `$localize` 标记。使用标准的 Angular i18n 工作流程进行翻译：",
          },
          { code: "extractI18n" },
          {
            p: "复数使用 ICU 消息，并遵循当前语言环境的复数规则。日期和时长使用 `Intl` 进行格式化。",
          },
          { h2: "本站支持的语言" },
          {
            p: "本文档提供 English、Polski、Español、Italiano、Français、Português、Deutsch、简体中文和日本語版本——与 IndexOne 网站的语言相同。",
          },
        ],
      },
      mcp: {
        title: "MCP 服务器",
        description:
          "让 Claude Code、Codex、GitHub Copilot、Cursor 和 Windsurf 直接访问 SurfaceOne 的文档、API 和令牌。",
        blocks: [
          {
            p: "`@surface-one/angular-mcp` 是一个 Model Context Protocol 服务器。你的 AI 助手会向它查询组件的确切 API、可运行的示例、源代码和样式、指南、页面模板以及主题变量——而不是靠猜测。所有内容都随包一起提供：它可以离线工作，并且始终与你的版本保持一致。",
          },
          { h2: "Claude Code" },
          { code: "mcpClaude" },
          { h2: "Codex" },
          { code: "mcpCodex" },
          { p: "或者将其添加到 `~/.codex/config.toml`：" },
          { code: "mcpCodexToml" },
          { h2: "VS Code 与 GitHub Copilot" },
          { p: "在项目中添加 `.vscode/mcp.json`：" },
          { code: "mcpVsCode" },
          { h2: "Cursor、Windsurf 和 Claude Desktop" },
          { code: "mcpJson" },
          { h2: "工具" },
          {
            list: [
              "`list_components` —— 所有组件系列及其入口点和选择器。",
              "`get_component_docs` —— 说明、导入方式、可运行的示例和完整 API。接受名称、slug、类名或选择器，例如 `soneBtn`。",
              "`get_component_source_code` 和 `get_component_source_styles` —— 实现代码。",
              "`get_docs` —— 指南页面和发布说明。",
              "`get_theme_variables` —— 每套皮肤在亮色和暗色模式下的令牌值。",
              "`list_templates` 和 `get_template` —— 可直接作为起点的完整页面。",
            ],
          },
          { h2: "试着这样问" },
          {
            list: [
              "“用 SurfaceOne 构建一个设置页面：包含一个开关、一个选择框和一个保存按钮。”",
              "“给我看看 SurfaceOne 对话框的 API。”",
              "“Paper 皮肤在暗色模式下使用哪些令牌？”",
            ],
          },
          {
            note: "将服务器与[智能体技能](/guide/skills)搭配使用：技能告诉助手如何使用 SurfaceOne，服务器则为它提供事实。",
          },
        ],
      },
      skills: {
        title: "智能体技能",
        description:
          "用一条命令为 Claude Code、OpenAI Codex 和 GitHub Copilot 安装 SurfaceOne 技能。",
        blocks: [
          {
            p: "智能体技能是包含 `SKILL.md` 的文件夹，助手会在任务需要时加载它们。Claude Code、Codex 和 GitHub Copilot 使用相同的格式，因此一个包即可同时服务这三者。",
          },
          {
            list: [
              "`surface-one-angular` —— 使用组件构建页面：设置、入口点、`sone-` 选择器、令牌、浮层和表单，并附带完整的组件目录。",
              "`surface-one-theming` —— 皮肤、亮色、暗色和跟随系统模式、强调色、令牌覆盖以及 latin-ext 字体。",
              "`surface-one-a11y-review` —— 适用于 SurfaceOne 页面的 WCAG 2.2 AA 检查清单。",
            ],
          },
          { h2: "安装" },
          { code: "skillsAdd" },
          { h2: "安装位置" },
          {
            list: [
              "**Claude Code** —— `.claude/skills/`（全局为 `~/.claude/skills/`）。",
              "**Codex** —— `.agents/skills/`（全局为 `~/.agents/skills/`）。",
              "**GitHub Copilot** —— `.agents/skills/`（全局为 `~/.copilot/skills/`）。",
            ],
          },
          {
            p: "升级 SurfaceOne 后，使用 `--force` 再次运行该命令即可刷新技能。",
          },
          {
            note: "同时添加 [MCP 服务器](/guide/mcp)——技能会在其可用时使用它的工具。",
          },
        ],
      },
      contributing: {
        title: "参与贡献",
        description: "分支、Conventional Commits、拉取请求和代码所有者。",
        blocks: [
          { p: "SurfaceOne 遵循与 IndexOne 相同的规则。" },
          { h2: "分支与提交" },
          {
            list: [
              "分支名称格式为 `<type>/<kebab-slug>`，例如 `feat/sone-calendar`。",
              "提交标题和 PR 标题遵循 Conventional Commits：`<type>(<scope>): <subject>`，最多 100 个字符，主题使用小写。",
              "不添加任何形式的署名——不加 AI 共同作者尾注，也不加“generated with”之类的页脚。",
            ],
          },
          { code: "commit" },
          { h2: "拉取请求" },
          {
            p: "PR 正文使用仓库模板：每项实际改动用一行简短的英文描述。每个 PR 都需要代码所有者批准。",
          },
          { h2: "添加组件" },
          {
            list: [
              "创建 `packages/angular/<name>/`，包含组件、`index.ts` 和 `ng-package.json`。",
              "使用 `sone-` 选择器前缀、OnPush、Signal 输入，并且只使用令牌。",
              "添加 `<name>.stories.ts`，并在文档目录中注册该组件及其演示。",
            ],
          },
        ],
      },
    },
  },
  theme: {
    title: "主题",
    description: "SurfaceOne 的设计令牌、皮肤、颜色模式和强调色——实时呈现。",
    lead: "本页上的每个值都读取自实时令牌。调整控件，整个站点都会随之变化。",
    controls: "主题控件",
    skin: "皮肤",
    mode: "模式",
    accent: "强调色",
    accentDefault: "皮肤默认",
    skins: {
      studio: "Studio",
      paper: "Paper",
      minimalist: "Minimalist",
      neumorphism: "Neumorphism",
      surface: "Surface",
      linen: "Linen",
    },
    accents: {
      blue: "蓝色",
      teal: "青色",
      green: "绿色",
      orange: "橙色",
      pink: "粉色",
    },
    sections: {
      colors: "颜色角色",
      colorsLead: "语义化颜色。组件使用这些名称，而不是具体的色阶。",
      chart: "图表颜色",
      chartLead:
        "八种分类颜色用于系列、轨道和节点类型，另有五级顺序色阶以及正向 / 负向一对颜色。在每种皮肤和模式下，它们与卡片和页面表面的对比度都至少为 3:1。",
      palette: "强调色色板",
      typography: "排版",
      typographyLead: "所有皮肤共享的字号阶梯。",
      radius: "圆角",
      spacing: "间距",
      shadows: "阴影",
      tokens: "全部令牌",
      tokensLead: "@surface-one/tokens 的令牌文件及每个文件声明的自定义属性。",
    },
    sample: "天地玄黄，宇宙洪荒。日月盈昃，辰宿列张。 — Zażółć gęślą jaźń",
    reset: "重置",
  },
  templates: {
    title: "模板",
    description:
      "由 SurfaceOne 组件组合而成的现成界面：仪表盘、AI 聊天、设置、会议纪要、登录与注册、带校验的表单、消息、双侧边栏工作区、Markdown 编辑器、媒体、财务、CRM、网店、冲刺看板、工作流编辑器、文档页、更新日志和落地页。",
    lead: "完全使用该包构建的完整界面。可复制它们作为起点。",
    view: "查看模板",
    back: "全部模板",
    vueMissing: "此模板暂无 Vue 版本。",
    reactMissing: "此模板暂无 React 版本。",
    viewport: "视口",
    devices: {
      desktop: "桌面",
      tablet: "平板",
      phone: "手机",
    },
    items: {
      dashboard: {
        title: "仪表盘",
        description: "带侧边栏的应用外壳，包含页面标题、统计卡片和数据表格。",
      },
      chat: {
        title: "AI 聊天",
        description: "助手会话，包含消息、标记、建议和输入框。",
      },
      settings: {
        title: "设置",
        description: "分组的偏好设置，包含字段、开关、选项卡片和机密信息。",
      },
      notes: {
        title: "会议纪要",
        description: "一段录音，配有音频播放器、转录文本和渲染后的笔记。",
      },
      login: {
        title: "登录",
        description:
          "登录卡片，包含 Google、Apple 和 GitHub 按钮、邮箱和密码表单、校验以及“保持登录”选项。",
      },
      signup: {
        title: "注册",
        description:
          "分屏注册页，包含 SSO、密码强度指示、实时密码规则和条款确认。",
      },
      form: {
        title: "表单校验",
        description:
          "多分区长表单，包含响应式校验、跨字段规则以及链接到各字段的错误汇总。",
      },
      messages: {
        title: "消息",
        description:
          "私信收件箱，包含可搜索的会话列表、消息气泡、输入中提示和编辑框。",
      },
      workspace: {
        title: "双侧边栏",
        description: "任务工作区：左侧为可折叠的导航侧边栏，右侧为详情侧边栏。",
      },
      editor: {
        title: "Markdown 编辑器",
        description:
          "文档编辑器，包含文件列表、格式工具栏、编辑/分屏/预览模式和自动保存。",
      },
      media: {
        title: "媒体",
        description:
          "录音工作室：录制控制、录音库、音频播放器、章节时间线和实时转录。",
      },
      finances: {
        title: "财务",
        description:
          "财务概览：周期切换、关键指标、现金流图表、分类支出、预算、账户和交易表格。",
      },
      crm: {
        title: "CRM",
        description:
          "销售 CRM：交易管道看板、列表视图、管道统计以及带活动记录的交易详情面板。",
      },
      ecommerce: {
        title: "电子商务",
        description:
          "一个网店：分类筛选、带评分和收藏的商品网格、商品快速预览，以及带数量、优惠码和订单摘要的购物车。",
      },
      board: {
        title: "看板",
        description:
          "Jira 风格的冲刺看板：泳道、显示类型、优先级、故事点和经办人的事务卡片、快速筛选、拖放以及事务详情面板。",
      },
      workflow: {
        title: "工作流",
        description:
          "工作流自动化编辑器：包含触发器、条件和动作的节点画布、可停靠在任意边缘的绘图工具坞、小地图、检查器和测试运行。",
      },
      documentation: {
        title: "文档",
        description:
          "文档页面：分组导航与搜索、带代码示例的易读正文、提示框和步骤列表、上一页 / 下一页链接，以及随滚动高亮的“本页内容”目录。",
      },
      changelog: {
        title: "更新日志",
        description:
          "单一时间线上的产品发布说明：每个版本旁标注版本号和日期，附简短摘要以及新增 / 改进 / 修复列表，可按类型筛选，提供订阅按钮，左侧固定的版本列表可直接跳转到任一版本。",
      },
      landing: {
        title: "落地页",
        description:
          "由页面区块构建的产品落地页：带移动端菜单的网站页头、带预览卡片的首屏、功能区块、定价方案以及带链接栏的页脚。",
      },
    },
  },
  changelog: {
    title: "更新日志",
    description:
      "SurfaceOne 的每个版本，从新到旧：新组件、修复和不兼容变更，以及每个版本的发布日期。",
    eyebrow: "更新日志",
    heading: "SurfaceOne 的新变化",
    lead: "设计系统的每个版本，从新到旧。令牌、Angular 组件、MCP 服务器和技能共用同一个版本号。",
    npm: "从 npm 安装",
    github: "GitHub 上的所有版本",
    latest: "最新",
    englishNote: "版本说明以英文发布。",
    versions: "版本",
    show: "显示变更",
    all: "全部",
    features: "新功能",
    fixes: "修复",
    docs: "文档",
    breaking: "不兼容变更",
    empty: "没有包含此类变更的版本。",
  },
  notFound: {
    title: "页面未找到",
    description: "你要查找的页面不存在。",
    back: "返回首页",
  },
};
