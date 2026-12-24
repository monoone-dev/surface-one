import type { Messages } from "./en";

export const es: Messages = {
  meta: {
    siteName: "SurfaceOne",
    tagline: "Componentes tranquilos y accesibles para Angular, Vue y React",
    description:
      "SurfaceOne es un sistema de diseño accesible para Angular, Vue / Nuxt y React / Next.js: más de 70 familias de componentes, tokens de diseño independientes del framework, seis skins en modo claro y oscuro, y fuentes con cobertura latin-ext completa.",
  },
  a11y: {
    skipToContent: "Saltar al contenido",
    mainNav: "Principal",
    sectionNav: "Sección",
    breadcrumb: "Ruta de navegación",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    language: "Idioma",
    colorMode: "Modo de color",
    externalLink: "(se abre en una pestaña nueva)",
    copyCode: "Copiar código",
    codeSample: "Código {lang}",
    copied: "Copiado",
    onThisPage: "En esta página",
    preview: "Vista previa en directo",
  },
  nav: {
    home: "Inicio",
    components: "Componentes",
    guide: "Guía",
    theme: "Tema",
    templates: "Plantillas",
    changelog: "Cambios",
    storybook: "Storybook",
    github: "GitHub",
  },
  colorMode: {
    system: "Sistema",
    light: "Claro",
    dark: "Oscuro",
  },
  footer: {
    madeBy: "Hecho por {brand}.",
    license: "Publicado bajo la licencia MIT.",
    resources: "Recursos",
    project: "Proyecto",
    changelog: "Registro de cambios",
    contributing: "Cómo contribuir",
  },
  home: {
    title: "SurfaceOne — sistema de diseño para Angular, Vue y React",
    eyebrow: "Ahora también con React y Next.js",
    heading: "Crea interfaces serenas y accesibles con SurfaceOne",
    lead: "Componentes basados en señales para Angular, Vue / Nuxt y React / Next.js, tokens de diseño independientes del framework y seis skins cuidados al detalle en modo claro y oscuro: accesibles por defecto y listos para cualquier app.",
    getStarted: "Empezar",
    browseComponents: "Ver componentes",
    openStorybook: "Abrir Storybook",
    installLabel: "Instalar",
    stats: {
      components: "familias de componentes",
      symbols: "componentes y directivas",
      skins: "skins × claro/oscuro",
      locales: "idiomas de documentación",
    },
    featuresTitle: "Todo lo que necesita la interfaz de un producto",
    features: {
      tokens: {
        title: "Primero los tokens",
        body: "Cada color, radio, espaciado y sombra es una propiedad personalizada de CSS. Los componentes leen tokens, nunca valores fijos.",
      },
      skins: {
        title: "Seis skins, dos modos",
        body: "Surface, Linen, Studio, Paper, Minimalist y Neumorphism redeclaran los mismos tokens. Claro, oscuro o sistema, con un solo atributo.",
      },
      a11y: {
        title: "Accesible por defecto",
        body: "Botones reales, patrones ARIA de las prácticas de WAI-ARIA, foco visible, movimiento reducido y contraste AA.",
      },
      signals: {
        title: "Signals y zoneless",
        body: "Standalone, OnPush, inputs y models con signals. Funciona con Angular zoneless y renderizado en el servidor.",
      },
      fonts: {
        title: "latin-ext en todas partes",
        body: "Cada fuente incluida trae los subconjuntos latin y latin-ext, así que ą, ł, ő, ř y ș nunca cambian de fuente a mitad de palabra.",
      },
      frameworks: {
        title: "Un sistema, tres frameworks",
        body: "Los tokens viven en un paquete independiente del framework. Angular, Vue / Nuxt y React / Next.js renderizan el mismo marcado sobre la misma base.",
      },
    },
    showcaseTitle: "Una muestra de los componentes",
    showcaseLead:
      "Todo lo que ves abajo es el paquete real, renderizado en directo con el tema que has elegido.",
    ctaTitle: "Lanza tu próxima pantalla con SurfaceOne",
    ctaBody: "Instala el paquete, carga los tokens y empieza a componer.",
    frameworks: {
      label: "Framework",
      angular: "Angular",
      vue: "Vue / Nuxt",
      react: "React / Next.js",
      installStep: "Instalar",
      setupAngular: "Carga los estilos en angular.json",
      setupVue:
        "Añade el módulo de Nuxt (o el plugin de SurfaceOne en Vue puro)",
      setupReact:
        "Importa los estilos una sola vez, en el layout raíz (Next.js) o en main.tsx",
      worksWith: "Funciona con",
    },
    previewLabel:
      "Vista previa en vivo creada con componentes de SurfaceOne: una tarjeta de ingresos con un minigráfico, miembros del equipo con sus roles, interruptores de notificaciones y un chat de IA.",
  },
  components: {
    title: "Componentes",
    description:
      "Todos los componentes de SurfaceOne, agrupados por función: diseño, elementos, formularios, datos, navegación, superposiciones, bloques de página, chat con IA, editor, multimedia y flujo.",
    lead: "Cada componente tiene su propio punto de entrada, así que una app solo empaqueta lo que importa.",
    filterLabel: "Filtrar componentes",
    filterPlaceholder: "Filtrar por nombre…",
    filterClear: "Borrar el filtro",
    noResults: "Ningún componente coincide con «{query}».",
    count: "{count} componentes",
    categories: {
      layout: {
        name: "Diseño",
        description:
          "Estructura una pantalla: barras laterales, tarjetas y separadores.",
      },
      element: {
        name: "Elemento",
        description:
          "Las piezas pequeñas: botones, insignias, alertas e indicadores.",
      },
      form: {
        name: "Formulario",
        description:
          "Campos, selectores, interruptores, deslizadores y controles de opción.",
      },
      data: {
        name: "Datos",
        description:
          "Muestra registros: tablas, elementos, listas y estados vacíos.",
      },
      navigation: {
        name: "Navegación",
        description: "Desplázate por jerarquías.",
      },
      overlay: {
        name: "Superposición",
        description: "Diálogos, paneles, menús, tooltips y toasts.",
      },
      page: {
        name: "Página",
        description: "Encabezados y acciones de una ruta.",
      },
      chat: {
        name: "Chat con IA",
        description:
          "Hilos, mensajes, burbujas y marcadores de estado para asistentes.",
      },
      editor: {
        name: "Editor",
        description: "Renderiza y escribe markdown.",
      },
      media: {
        name: "Multimedia",
        description:
          "Grabación, reproducción, transcripciones y líneas de tiempo.",
      },
      flow: {
        name: "Flujo",
        description:
          "Dibuja diagramas y flujos de trabajo: un lienzo de nodos con conexiones, controles, un minimapa y un dock de herramientas.",
      },
    },
    page: {
      import: "Importación",
      usage: "Uso",
      api: "Referencia de la API",
      selector: "Selector",
      exportAs: "Exportar como",
      inputs: "Inputs",
      outputs: "Outputs",
      name: "Nombre",
      type: "Tipo",
      default: "Predeterminado",
      required: "obligatorio",
      twoWay: "bidireccional",
      noInputs: "Sin inputs.",
      openInStorybook: "Abrir en Storybook",
      viewSource: "Ver código fuente",
      previous: "Anterior",
      next: "Siguiente",
      preview: "Vista previa",
      code: "Código",
      framework: "Framework",
      vueMissing: "Todavía no hay componente de Vue.",
      vueReadme: "Ver qué incluye el paquete de Vue",
      nuxtNote:
        "En Nuxt, añade `@surface-one/vue/nuxt` a `modules` en `nuxt.config.ts`: importa automáticamente todos los componentes `Sone*`, así que el import de arriba es opcional.",
      reactMissing: "Todavía no hay componente de React.",
      reactReadme: "Ver qué incluye el paquete de React",
      availability: "Disponible en",
      available: "disponible",
      unavailable: "aún no disponible",
      nativeAvailable: "Está disponible en React Native.",
      nativeMissing: "Aún no está disponible en React Native.",
      nextNote:
        'En Next.js, usa los componentes directamente desde los server components: los que tienen estado están marcados con `"use client"` en el paquete.',
      kind: {
        component: "Componente",
        directive: "Directiva",
        pipe: "Pipe",
      },
    },
    diagrams: {
      title: "Diagramas",
      intro:
        "Un bloque de código `mermaid` se dibuja como diagrama cuando la aplicación entrega su Mermaid a SurfaceOne; sin eso sigue siendo un bloque de código. Instala `mermaid` 11.15.0 o posterior y añade el cargador una vez. Mermaid solo se carga cuando hay un diagrama en la página.",
      types:
        "Se dibujan: diagramas de flujo, de secuencia, de estados, de entidad-relación y de clases, mapas mentales y líneas de tiempo. Otros tipos (como `gantt` y gráficos de cifras), el contenido no permitido y los diagramas con errores muestran su código con una nota breve.",
      safety:
        "El código se trata como no fiable: Mermaid funciona en modo `strict` sin HTML en las etiquetas, se eliminan las directivas y las instrucciones de estilo, se rechaza todo lo que pueda descargar un archivo y el dibujo se limpia de nuevo antes de llegar a la página. En el editor el diagrama sigue siendo código editable y se dibuja en la vista previa.",
      native:
        "React Native no tiene `sone-markdown`: usa `SoneMermaidDiagram` para los bloques `mermaid` de tu propia vista de markdown. Mermaid necesita un DOM, así que le pasas un lienzo: en el teléfono, un componente DOM de Expo alrededor de `SoneDiagramDomCanvas` (instala `mermaid` y `dompurify`).",
    },
    entries: {
      sidebar:
        "Una barra lateral de aplicación plegable con encabezado, grupos, menús, insignias, un riel y un área de contenido insertada: el Sidebar de shadcn/ui para Angular.",
      card: "Una superficie que agrupa contenido relacionado, con encabezado, título, descripción, acción, contenido y pie.",
      separator:
        "Una línea fina de un píxel entre contenidos, horizontal o vertical, decorativa o semántica.",
      "scroll-area":
        "Un contenedor de desplazamiento con barras finas en los colores de los tokens y el desplazamiento propio del navegador: vertical, horizontal o ambos, accesible con el teclado cuando el contenido desborda y con bordes difuminados opcionales.",
      resizable:
        "Paneles lado a lado o apilados con tiradores entre ellos: arrástralos o usa el teclado del divisor de ventanas de WAI-ARIA, con tamaños mínimo y máximo, paneles plegables, tamaños bidireccionales y guardado opcional.",
      collapsible:
        "Muestra y oculta una región con un disparador que mantiene sincronizados aria-expanded y aria-controls.",
      disclosure:
        "Una sección de revelación progresiva que sigue el patrón Disclosure de WAI-ARIA.",
      accordion:
        "Secciones apiladas que muestran y ocultan su contenido, una o varias a la vez, siguiendo el patrón Accordion de WAI-ARIA.",
      breadcrumb:
        "El rastro de enlaces desde la página de inicio hasta la actual, con separadores, puntos suspensivos para los elementos contraídos y enlaces compatibles con el router.",
      "navigation-menu":
        "Navegación del sitio: enlaces y disparadores en un nav, cada disparador muestra un panel de enlaces al hacer clic, al pasar el puntero o con el teclado; botones de despliegue y enlaces reales, no un menú ARIA.",
      "app-bar":
        "La barra superior de una pantalla: un botón o enlace para volver, el título como encabezado real con un subtítulo y acciones al final, en un header que puede fijarse arriba y respeta el notch.",
      "tab-bar":
        "Navegación inferior de estilo móvil: enlaces o botones con iconos y la etiqueta de la pestaña activa, como una píldora flotante o una barra a todo el ancho que respeta el indicador de inicio.",
      rail: "Una columna estrecha de botones con iconos junto a la página para los lugares de la app, con el lugar actual resaltado, descripciones emergentes e insignias de «ocupado», «atención» u «ok».",
      "tab-strip":
        "Pestañas de documentos para una ventana de escritorio: un punto de estado y una nota por pestaña, botones de cerrar y nueva pestaña, flechas y Supr o ⌘W para cerrar.",
      mark: "Una marca de app o de origen: una pequeña baldosa redondeada con un degradado en uno de doce tonos y un glifo blanco, a un tamaño predefinido o cualquiera.",
      pagination:
        "Navegación entre páginas con botones de anterior y siguiente, la página actual marcada y puntos suspensivos para las páginas omitidas: enlaces componibles o un componente listo para usar a partir del número de páginas.",
      alert:
        "Un aviso para información importante, con título, descripción, acción y cinco tonos.",
      avatar:
        "Una imagen de usuario con iniciales como alternativa y un glifo genérico sin sesión iniciada.",
      "avatar-group":
        "Avatares superpuestos con un «+N» para el resto: personas con imagen o iniciales, o avatares hijos, limitados por max, como un único grupo con nombre.",
      badge:
        "Una etiqueta compacta para estados, recuentos o etiquetas, con seis variantes y cuatro tintes de estado.",
      banner:
        "Un aviso de estado de una línea con un glifo inicial; los errores y advertencias se anuncian a los lectores de pantalla.",
      "bar-chart":
        "Un gráfico de columnas para una serie corta con etiquetas de eje, información al pasar el puntero y al enfocar, navegación con flechas y una tabla de datos oculta para lectores de pantalla.",
      "line-chart":
        "Una o varias series sobre categorías o tiempo: líneas rectas o suavizadas, un eje de valores con marcas redondas, puntos, leyenda y tooltip, con foco itinerante y una tabla de datos oculta.",
      "area-chart":
        "Series dibujadas como áreas rellenas, superpuestas o apiladas, con el eje, la leyenda, el tooltip, el foco itinerante y la tabla de datos oculta del gráfico de líneas.",
      "donut-chart":
        "Las partes de un todo como un anillo: un segmento por parte, el total en el centro, una leyenda con los valores y segmentos que se pueden señalar o recorrer con las flechas.",
      "bar-list":
        "Una lista ordenada de barras horizontales con etiqueta y el valor al lado, escaladas al valor máximo o al total; la etiqueta admite cualquier plantilla.",
      button:
        "El único botón: seis variantes, cuatro tamaños de texto y cuatro tamaños de icono cuadrado, además de grupos de botones.",
      icon: "Glifos SVG en línea dibujados en currentColor: sin fuente de iconos ni peticiones adicionales.",
      kbd: "Teclas y combinaciones de teclas.",
      logo: "Los logotipos de SurfaceOne, IndexOne e Ivy, que cambian con el modo de color.",
      progress:
        "Una barra de progreso lineal, determinada o indeterminada, con un rol progressbar accesible.",
      "download-progress":
        "Una barra de progreso con un texto que se actualiza en directo y una acción de cancelar opcional.",
      meter:
        "Un indicador segmentado para cantidades ordinales aproximadas, como la precisión o la velocidad.",
      skeleton:
        "Un marcador de posición pulsante, dimensionado por su contenedor, mientras carga el contenido.",
      sparkline:
        "Un gráfico de línea, área, barras o calor del tamaño de una palabra, sin ejes, en un único SVG estirado; decorativo por defecto o una imagen con un resumen hablado.",
      spinner:
        "Un indicador de carga giratorio dibujado en currentColor a cualquier tamaño.",
      "status-dot":
        "Un pequeño punto de estado redondo en un tono semántico, con pulso y nombre accesible opcionales.",
      input:
        "Campos, etiquetas, descripciones, errores y grupos de campos con complementos: inputs nativos con el estilo del sistema.",
      "image-picker":
        "Un campo de imagen pulsable sobre un input de archivo nativo: un marcador de posición discontinuo y después la vista previa con botones para cambiar y quitar, que guarda el archivo elegido o la URL de una imagen guardada.",
      select:
        "Un select nativo como control de formulario con opciones proyectadas.",
      calendar:
        "Una cuadrícula mensual para elegir una fecha, un rango o varias fechas, con las teclas de cuadrícula de fechas de WAI-ARIA, mínimo y máximo, días desactivados y nombres de mes de Intl.",
      "date-picker":
        "Un botón que muestra una fecha y abre un calendario en un popover, para una fecha o un rango, como control de formulario con formato de Intl.",
      combobox:
        "Un campo de texto que filtra una lista de opciones mientras escribes, con grupos, estado vacío, selección múltiple como chips y las teclas de combobox de WAI-ARIA, como control de formulario.",
      checkbox:
        "La casilla de verificación nativa con estado indeterminado, emparejada con su etiqueta mediante un campo, para formularios y listas de «seleccionar todo».",
      "radio-group":
        "Un conjunto de botones de opción nativos que comparten un nombre y un valor, con teclas de flecha y una sola parada de Tab, como control de formulario.",
      switch:
        "Un interruptor de encendido/apagado que funciona como control de formulario, en dos tamaños.",
      slider:
        "Un deslizador de rango con relleno de acento y un tirador redondo, utilizable como control de formulario.",
      "power-slider":
        "Una escala discreta como control de rango que muestra una vista previa al arrastrar y confirma al soltar.",
      segmented:
        "Un control segmentado de opción única generado a partir de datos: el patrón Claro / Oscuro / Sistema.",
      "toggle-group":
        "Conmutadores, grupos de conmutadores y pestañas con foco itinerante y cualquier orientación.",
      "choice-card":
        "Tarjetas de opción enriquecidas donde toda la tarjeta es la opción, con una sola parada de tabulación y navegación con flechas.",
      "secret-field":
        "Introduce, guarda y borra un secreto, como una clave de API, con un estado de configurado / sin configurar.",
      "copy-button":
        "Copia un valor al portapapeles con una breve confirmación «Copiado» que también oyen los lectores de pantalla.",
      "input-otp":
        "Un campo de código de un solo uso: un único campo real dibujado como casillas separadas, para que pegar, el autocompletado y los lectores de pantalla funcionen sin más.",
      "password-input":
        "Un campo de contraseña con un botón para mostrarla u ocultarla, como control de formulario.",
      stepper:
        "El avance por un flujo de varios pasos como puntos o pasos numerados, con el contador «Paso x de y».",
      rating:
        "Estrellas para una puntuación: una imagen de solo lectura con fracciones o un grupo de radio para valorar con el teclado, como control de formulario.",
      textarea:
        "El campo nativo de varias líneas con el aspecto de la skin: altura automática entre un mínimo y un máximo de filas, estado no válido y un contador de caracteres que anuncia cuántos quedan.",
      "file-upload":
        "Una zona para soltar archivos alrededor del campo de archivo nativo: haz clic o suelta archivos, que se comprueban según los tipos aceptados y los límites de tamaño y cantidad, y se listan con su tamaño, una vista previa de imagen y un botón para quitarlos.",
      "input-number":
        "Un campo numérico con botones de menos y más: un spinbutton con flechas, Re Pág / Av Pág e Inicio / Fin, limitado a min y max, como control de formulario.",
      flow: "Un lienzo de nodos para diagramas y flujos: nodos arrastrables, conexiones curvas con etiquetas, puntos de conexión, desplazamiento y zoom, controles y un minimapa.",
      dock: "Una barra de herramientas de dibujo que se acopla al borde superior, inferior, izquierdo o derecho de un lienzo, con navegación por flechas y tooltips.",
      confirm:
        "Una confirmación en línea en lugar de un modal: título, descripción y error, primero Cancelar y luego Confirmar, foco en la acción, Escape cancela y estado ocupado.",
      "search-field":
        "Un cuadro de búsqueda con lupa y botón para borrar; Enter envía y Escape borra. Funciona como control de formulario.",
      "collapsible-section":
        "Una sección con título que se pliega: un botón de cabecera con flecha, subtítulo y contador, y el contenido debajo.",
      "filter-chips":
        "Botones de filtro de una sola opción generados a partir de datos, como chips o pestañas, con un contador por opción y navegación con flechas.",
      "section-heading":
        "La fila de encabezado de una sección: un h2 a h4 real cuyo nombre es solo el título (el contador opcional se lee después), con acciones al final.",
      "load-more":
        "El botón «Mostrar más» al final de una lista paginada, con el número restante, un estado de carga y un reintento tras un error.",
      "tag-input":
        "Escribe etiquetas como chips que se pueden quitar: Intro o una coma añade una y Retroceso quita la última; funciona como control de formulario.",
      table:
        "Una tabla de datos densa definida mediante plantillas de columna, con títulos y un estado vacío.",
      "data-table":
        "Una tabla basada en datos construida sobre Table: columnas ordenables, un filtro global, paginación, selección de filas con casillas, un menú de visibilidad de columnas y estados de carga y vacío.",
      carousel:
        "Diapositivas en una pista con scroll-snap y sin dependencias: Anterior y Siguiente, puntos opcionales, deslizamiento y teclas de flecha, bucle, varias diapositivas por vista y reproducción automática opcional que se pausa al pasar el puntero o al recibir el foco, según el patrón Carousel de WAI-ARIA.",
      item: "Una fila con multimedia, título, descripción y acciones, para listas y ajustes.",
      "empty-state": "Explica una vista vacía y ofrece el siguiente paso.",
      graph:
        "Un diagrama de red interactivo en un lienzo: disposiciones de fuerzas, por grupos y por capas, desplazamiento y zoom, navegación con teclado y una lista de nodos.",
      "source-list":
        "Una lista de fuentes con título, en forma de chips o filas, con un conmutador para mostrar más. O plegadas en un solo chip con marcas apiladas y un recuento que abre la lista.",
      "chart-legend":
        "Muestras de color y una leyenda de gráfico cuyos elementos pueden mostrar u ocultar series.",
      "stacked-bar":
        "Una barra dividida en las partes de un total, con pista restante opcional, leyenda y un resumen para lectores de pantalla.",
      stat: "Cifras clave en una lista de descripción: etiqueta, valor, nota y tendencia, como tarjetas, mosaicos hundidos o una fila sencilla.",
      command:
        "Una lista y paleta de comandos con búsqueda: campo combobox, opciones resaltadas con el teclado, grupos y filtrado integrado.",
      tree: "Navegación con teclado para un árbol de filas: flechas, expandir y contraer, búsqueda al escribir y una sola parada de Tab, según el patrón tree de WAI-ARIA.",
      "tree-row":
        "Una fila de árbol de archivos con sangría, conmutador para expandir, selección y acciones.",
      dialog:
        "Diálogos modales y diálogos de alerta con gestión del foco y cierre con Escape o al pulsar el fondo.",
      sheet: "Un panel modal anclado a cualquier borde de la ventana.",
      drawer:
        "Un Sheet que se cierra deslizándolo: un panel desde abajo o desde cualquier borde con un tirador, cierre por deslizamiento y puntos de anclaje opcionales, conservando la captura del foco, Escape y el fondo atenuado del Sheet.",
      menu: "Menús desplegables con grupos, etiquetas, atajos, elementos de casilla y de opción, y submenús.",
      "context-menu":
        "Los elementos, submenús y teclas de la familia de menús, abiertos donde se piden: con clic derecho junto al puntero, con una pulsación larga bajo el dedo o con la tecla de menú contextual y Mayús+F10.",
      menubar:
        "Una barra de menús al estilo de escritorio construida con la familia de menús: una sola parada de tabulación, flechas entre los menús y hacia sus vecinos, y cambio al pasar el puntero cuando hay un menú abierto.",
      popover:
        "Un panel no modal anclado a su disparador, colocado en cualquier lado, que toma el foco y se cierra con Escape o con un clic fuera.",
      "hover-card":
        "Una tarjeta de vista previa para un enlace, que aparece al pasar el puntero o al enfocarlo con el teclado tras un breve retraso y sigue abierta mientras el puntero esté sobre el enlace o la tarjeta; no es modal y en pantallas táctiles se abre con un toque.",
      "row-menu":
        "El menú desplegable de puntos suspensivos para acciones por fila, con gestión de clics externos y teclado.",
      tooltip:
        "Un tooltip al pasar el cursor o enfocar, para controles solo con icono, en cualquier lado y con flecha opcional.",
      toaster:
        "Notificaciones toast apiladas con acciones y cierre: la app gestiona la cola.",
      "page-header":
        "El bloque de título de una ruta con antetítulo, título, descripción y acciones.",
      "page-actions":
        "Las acciones del encabezado de una página de documento: estado, un control principal y un menú de desbordamiento.",
      "page-hero":
        "El bloque de apertura de una landing page: un antetítulo, el título como encabezado real, una descripción y enlaces de llamada a la acción, con medios al lado o debajo y lados intercambiables.",
      "page-section":
        "Una sección de una landing page: un icono, un antetítulo, el título como encabezado real, una descripción, una cuadrícula de funciones con iconos y enlaces, y medios al lado o debajo.",
      "pricing-plan":
        "Los planes de una página de precios: un título con insignia, el precio (tachado cuando lo sustituye un descuento) con su facturación, una lista de funciones con marcas de verificación, una llamada a la acción y condiciones, con un plan destacado.",
      "page-footer":
        "El pie de un sitio: tu marca, columnas de enlaces con título en una navegación con nombre y una fila inferior con la línea de copyright y tu propio contenido, en un elemento footer.",
      "page-site-header":
        "La cabecera de un sitio: un logotipo, la navegación y acciones, con un botón de menú que abre la navegación en un panel Sheet en pantallas estrechas, en un header que puede fijarse arriba.",
      chat: "La anatomía completa del chat: panel, hilo, mensajes, redactor, envío, sugerencias e indicador de escritura. Los adjuntos se colocan sobre el campo como pequeñas tarjetas que se pueden quitar.",
      terminal:
        "Una conversación con un agente como terminal: un registro monoespaciado donde tus líneas destacan, la actividad de herramientas discreta, un estado en vivo que dice quién trabaja y desde cuándo, y un prompt.",
      "agent-chat":
        "La misma conversación con un agente como chat: tus mensajes en burbujas de acento, los agentes bajo sus avatares, la actividad de herramientas discreta, un estado de trabajo en vivo y un cuadro de mensaje. Se intercambia con Terminal pieza por pieza. Una pregunta del agente con filas de respuesta y teclas numéricas, y una fila plegada «Pensó durante N segundos».",
      "chat-history":
        "Conversaciones guardadas con el asistente: filtra por título, abre una y agrúpalas por antigüedad en una barra lateral, con estados de carga, vacío y error.",
      message:
        "Una entrada de un hilo: avatar, encabezado, burbujas y pie, alineados al inicio o al final.",
      bubble:
        "La burbuja de diálogo de un mensaje, en las variantes default, secondary, muted y ghost.",
      marker:
        "Una línea de estado en un hilo, como «Pensando…» o «Se han buscado 4 notas».",
      markdown:
        "Renderiza markdown con sabor GitHub como texto y edítalo con barra de herramientas, vista previa en directo y vista dividida. Los bloques Mermaid pueden dibujarse como diagramas.",
      "audio-player":
        "Un reproductor de grabaciones compacto con saltos, progreso, tiempo y velocidad de reproducción.",
      recording:
        "Botón de grabación, conmutador de micrófono, medidor de nivel, orbe de estado, cronómetro, indicador de grabación y estado de procesamiento para interfaces de captura.",
      "speaker-chip":
        "Las iniciales de un hablante en un avatar del color de su papel y su nombre, obtenidos de una sola clave de hablante de la transcripción.",
      transcript:
        "Una transcripción agrupada por turnos en la que se puede hacer clic para saltar a ese punto.",
      "side-panel":
        "Un panel acoplado junto a la página, con encabezado, título, acciones, botón de cierre y un cuerpo desplazable.",
      "floating-bar":
        "La píldora que flota sobre todas las apps mientras la grabación está lista, en curso o en proceso, con un botón de cierre.",
      "live-transcript": "El registro de subtítulos de una grabación en curso.",
      timeline:
        "Carriles de bloques y una franja de capítulos en una misma escala de tiempo, con cabezal de reproducción, capítulos y leyenda.",
    },
  },
  guide: {
    title: "Guía",
    description:
      "Aprende a instalar, tematizar y usar SurfaceOne en una app de Angular.",
    pages: {
      introduction: {
        title: "Introducción",
        description:
          "Qué es SurfaceOne, en qué se basa y cómo encajan los paquetes.",
        blocks: [
          {
            p: "SurfaceOne es el sistema de diseño de IndexOne, extraído en paquetes que cualquier app puede usar. Se basa en las convenciones de **shadcn/ui**, adaptadas a Angular mediante la anatomía de **spartan/ui**, y lee cada valor de los tokens de diseño.",
          },
          { h2: "Paquetes" },
          {
            list: [
              "`@surface-one/tokens`: CSS independiente del framework con los tokens, los seis skins en claro y oscuro, los acentos y las fuentes latin-ext.",
              "`@surface-one/angular`: los componentes. Cada familia de componentes es su propio punto de entrada, como `@surface-one/angular/button`.",
            ],
          },
          {
            p: "`@surface-one/vue` lleva los mismos componentes a Vue 3 y Nuxt (con el módulo `@surface-one/vue/nuxt`), y `@surface-one/react` a React 19 y Next.js. Todos comparten `@surface-one/tokens`, de modo que un tema se ve idéntico en todos los frameworks.",
          },
          {
            p: "`@surface-one/react-native` los lleva a iOS y Android, con los mismos tokens resueltos para React Native. Consulta [React Native](/guide/react-native).",
          },
          { h2: "Basado en spartan/ui, shadcn/ui y Nuxt UI" },
          {
            list: [
              "**spartan/ui** (ng-spartan): la anatomía de Angular, es decir, partes basadas en directivas, nombres de inputs y comportamiento.",
              "**shadcn/ui**: el núcleo visual, es decir, variantes, tamaños y los estilos sobre los que se construyen nuestros skins.",
              "**Nuxt UI**: la documentación, es decir, categorías de componentes, plantillas, el servidor MCP y las skills para agentes.",
            ],
          },
          { h2: "Principios" },
          {
            list: [
              "**Solo tokens.** Los componentes consumen `var(--token)`; un skin redeclara tokens y nunca bifurca un componente.",
              "**Primero lo nativo.** Un botón es un `<button>` y un selector es un `<select>`. ARIA cubre lo que el HTML nativo no ofrece.",
              "**Signals y zoneless.** Componentes standalone, OnPush, inputs, models y outputs con signals.",
              "**Islas opacas sobre un único panel de cristal.** El contenido siempre está sobre una superficie opaca; solo el marco de la app deja ver el fondo pintado y nada se desenfoca: una interfaz serena con un acento contenido.",
            ],
          },
          { h2: "Nomenclatura" },
          {
            p: "Todos los selectores de elemento empiezan por `sone-` (`<sone-dialog>`, `<sone-switch>`) y todas las directivas de atributo por `sone` (`button[soneBtn]`, `[soneCard]`). Los símbolos de TypeScript empiezan por `Sone`.",
          },
          {
            note: "¿Quieres explorar todos los estados de un componente? [Storybook](/storybook/) los renderiza uno a uno con controles en directo.",
          },
        ],
      },
      installation: {
        title: "Instalación",
        description:
          "Añade SurfaceOne a una aplicación de Angular 22 en tres pasos.",
        blocks: [
          { h2: "1. Instala los paquetes" },
          { code: "install" },
          {
            p: "El punto de entrada de markdown también necesita sus dependencias peer opcionales (`marked`, `dompurify` y los paquetes `@codemirror/*`). Instálalas solo si importas `@surface-one/angular/markdown`. Añade `mermaid` solo si quieres [diagramas](/components/markdown).",
          },
          { h2: "2. Carga los estilos" },
          {
            p: "Añade los tokens y la hoja de estilos de los componentes al array `styles` de tu target de compilación, primero los tokens:",
          },
          { code: "angularJson" },
          {
            p: "Los estilos de los componentes son globales a propósito: la mayoría de las partes se proyectan o se renderizan en portales, donde la encapsulación emulada no llega.",
          },
          { h2: "3. Activa la localización" },
          {
            p: "Los componentes marcan sus textos integrados (como «Cerrar») con `$localize`, así que añade el polyfill:",
          },
          { code: "localize" },
          { h2: "Usa un componente" },
          { code: "usage" },
          {
            p: "A continuación, elige un skin y un modo de color en la página [Tema](/theme).",
          },
        ],
      },
      "react-native": {
        title: "React Native",
        description:
          "Usa los componentes de SurfaceOne en una aplicación de React Native o Expo, con el tema de los mismos tokens y skins.",
        blocks: [
          {
            p: "`@surface-one/react-native` lleva los componentes a iOS y Android. Usa los mismos nombres `Sone*` y las mismas props que el paquete de React siempre que tengan sentido en un teléfono, con los mismos roles, nombres y estados para los lectores de pantalla. React Native no tiene CSS, así que cada token se resuelve de antemano para cada skin, modo de color y acento, y un provider entrega los valores a todos los componentes.",
          },
          { h2: "1. Instala los paquetes" },
          { p: "En una aplicación de Expo (SDK 53 o posterior):" },
          { code: "installExpo" },
          {
            p: "En una aplicación de React Native sin Expo (0.78 o posterior, con la New Architecture):",
          },
          { code: "installReactNative" },
          { h2: "2. Envuelve la aplicación en el provider" },
          { code: "reactNativeProvider" },
          {
            list: [
              "`skin`: `surface`, `linen`, `studio`, `paper`, `minimalist` o `neumorphism`, importado de `@surface-one/react-native/skins`. Cada skin es su propio módulo, así que la aplicación solo empaqueta los skins que usa.",
              "`colorMode`: `light`, `dark` o `system` (el valor por defecto, que sigue al dispositivo).",
              "`accent`: `blue`, `teal`, `green`, `orange` o `pink`; omítelo para usar el acento propio del skin.",
              "`tokens` sobrescribe valores sueltos y `messages` traduce los textos integrados.",
            ],
          },
          {
            p: "El provider es opcional: sin él, los componentes se muestran con Minimalist, en modo claro y en inglés.",
          },
          { h2: "Tokens en tus propias vistas" },
          {
            p: "Cada token conserva su nombre de CSS en camelCase (`--surface-raised` → `surfaceRaised`, `--space-4` → `space4`). Los colores son strings, las longitudes son números en dp y las sombras son strings de `boxShadow`:",
          },
          { code: "reactNativeTokens" },
          { h2: "Fuentes" },
          {
            p: "Por defecto, los componentes usan la fuente de la plataforma. Para usar las familias del skin, cárgalas primero y luego define `fonts`:",
          },
          { code: "reactNativeFonts" },
          { h2: "Qué cambia respecto a la web" },
          {
            list: [
              "`onPress` sustituye a `onClick`, y `style` (que se combina al final) sustituye a `className`.",
              "Los estados de pulsación sustituyen a los de hover. El anillo de foco aparece con el foco del teclado.",
              "Los diálogos y las hojas son modales nativos: tocar el fondo o pulsar el botón Atrás de Android los cierra.",
              "El texto hereda de su componente: un string dentro de un botón o un badge se convierte en su etiqueta, y `SoneText` y `SoneIcon` toman el color y el tamaño del entorno.",
              "El ajuste de reducir movimiento del dispositivo detiene los spinners, los skeletons y las transiciones.",
            ],
          },
          {
            note: "Se cubren los formularios, las superposiciones y los componentes de visualización y de datos. Las familias exclusivas de la web (sidebar, menús, tooltips, tablas, markdown, flow, el chat de IA y el editor) no. Para los bloques `mermaid` está `SoneMermaidDiagram`.",
          },
        ],
      },
      theming: {
        title: "Temas",
        description:
          "Cambia de skin, modo de color y acento con tres atributos, y sobrescribe cualquier token.",
        blocks: [
          { p: "Tres atributos en `<html>` controlan todo el sistema:" },
          {
            list: [
              "`data-skin`: `surface`, `linen`, `studio`, `paper`, `minimalist` o `neumorphism`.",
              "`data-theme`: `light`, `dark` o `system` (sin atributo también sigue al sistema).",
              "`data-accent`: `blue`, `teal`, `green`, `orange` o `pink`; sin atributo se usa el acento propio del skin.",
            ],
          },
          { code: "themeAttributes" },
          { h2: "Evita el parpadeo del tema incorrecto" },
          {
            p: "Define los atributos antes del primer pintado con un pequeño script en línea en `index.html`:",
          },
          { code: "themeScript" },
          { h2: "Sobrescribe tokens" },
          {
            p: "Cada decisión visual es una propiedad personalizada. Redeclárala bajo el mismo selector para cambiarla en todas partes:",
          },
          { code: "overrideTokens" },
          {
            p: "Consulta todos los tokens, en directo, en la página [Tema](/theme).",
          },
        ],
      },
      utilities: {
        title: "Utilidades",
        description:
          "Clases auxiliares globales de diseño y texto incluidas en la hoja de estilos de los componentes.",
        blocks: [
          {
            p: "`@surface-one/angular/styles.css` (y `@surface-one/vue/styles.css`, `@surface-one/react/styles.css`) incluyen algunas clases auxiliares globales para que una app no reescriba los mismos contenedores flex y estilos de texto en cada componente. Cada valor es un token.",
          },
          { h2: "Diseño" },
          {
            list: [
              "`.stack` — una columna flex; separación `--space-3`.",
              "`.cluster` — una fila de chips o botones que se ajusta y está centrada verticalmente; separación `--space-2`.",
              "`.row` — una fila centrada que no se ajusta; `.row-between` separa sus extremos. Separación `--space-2`.",
              '`data-gap="1"` … `"8"` en cualquiera de ellas elige el paso `--space-1` … `--space-8`.',
            ],
          },
          { code: "layoutUtilities" },
          { h2: "Texto" },
          {
            list: [
              "`.text-hint` — una línea secundaria bajo un control o un estado vacío: color secundario, `sm`, interlineado normal, sin margen.",
              "`.text-caption` — letra pequeña: color atenuado, `xs`.",
              "`.truncate` — una línea recortada con puntos suspensivos; `min-width: 0` le permite encogerse dentro de una pista flex o grid.",
              "`.list-reset` — un `<ul>` / `<ol>` sin viñetas, margen ni relleno.",
              "También están `.text-secondary`, `.text-muted`, `.text-success`, `.text-danger`, `.section-label` y `.sr-only`.",
            ],
          },
          { code: "textUtilities" },
          {
            note: "Son nombres de clase normales. Si tu app ya usa `.row` o `.stack` para otra cosa, la regla global también se aplica allí: renombra tu clase o ten en cuenta las propiedades que define.",
          },
          { h2: "Reglas de estilo" },
          {
            p: "`@surface-one/stylelint-config` convierte la regla de «solo tokens» en un lint. Usa solo reglas nativas de stylelint, lee archivos `.css`, `.scss` y los bloques `<style>` de los archivos `.vue`, y cada mensaje indica el token que debes usar:",
          },
          {
            list: [
              "Sin colores en bruto: nada de hex, colores con nombre ni `rgb()` / `hsl()` / `oklch()`. Usa un token del tema como `var(--text-primary)`, o `color-mix()` sobre tokens para un matiz; `transparent` y `currentColor` siguen permitidos.",
              "Sin `px` en bruto en `gap`, `padding`, `margin`, `border-radius`, `box-shadow`, `font-size` ni `letter-spacing`: usa `--space-*`, `--radius-*`, `--shadow-*`, `--font-size-*` y `--tracking-*`. `0` está permitido, y los tamaños estructurales (`width`, `height`, `min-*`, `max-*`, `inset`) conservan sus píxeles.",
              "`z-index` usa la escala `--z-*` — `var(--z-raised)`, `var(--z-dropdown)`, `var(--z-modal)` … — o un paso respecto a un peldaño, `calc(var(--z-raised) + 1)`.",
              "La línea fina es `var(--border-width-thin) solid`, nunca `1px solid`.",
              "`backdrop-filter` es solo el velo de la piel: `blur(var(--scrim-blur))`.",
              "Las duraciones vienen de `--transition`, `--transition-fast` y los pasos `--duration-*`, nunca de `ms` o `s` en bruto.",
            ],
          },
          { code: "stylelintInstall" },
          { code: "stylelintConfig" },
          {
            p: "Exime solo los archivos que definen tus propios tokens. Cuando un valor en bruto es realmente estructural, silencia esa única línea y explica por qué; una desactivación sin motivo, o que no silencia nada, también es un error:",
          },
          { code: "stylelintDisable" },
        ],
      },
      fonts: {
        title: "Fuentes",
        description:
          "Fuentes variables autoalojadas con los subconjuntos latin y latin-ext.",
        blocks: [
          {
            p: "`@surface-one/tokens` incluye todas las fuentes a las que hace referencia —Inter, Geist, Geist Mono, Figtree, DM Sans, JetBrains Mono, Schibsted Grotesk y Source Serif 4— como fuentes variables WOFF2 autoalojadas. No se carga nada desde una CDN.",
          },
          { h2: "latin-ext es obligatorio" },
          {
            p: "Cada familia incluye dos archivos: **latin** y **latin-ext**. El subconjunto latin por sí solo no contiene ą, ć, ę, ł, ń, ś, ź, ż (ni ő, ř, ș…), así que el navegador dibujaría esos glifos con una fuente del sistema a mitad de palabra. Gracias a la división por `unicode-range`, una página solo descarga el archivo latin-ext cuando renderiza alguno de esos caracteres.",
          },
          { code: "fontFace" },
          {
            p: "El texto en chino y japonés recurre a la fuente CJK de la plataforma a través de cada pila de fuentes.",
          },
          { h2: "Añadir una fuente" },
          {
            p: "Solo se acepta una familia nueva si incluye ambos subconjuntos. Añade los dos archivos WOFF2 a `packages/tokens/fonts/` y un par de reglas `@font-face` a `fonts.css`.",
          },
        ],
      },
      accessibility: {
        title: "Accesibilidad",
        description:
          "Cómo cumple SurfaceOne las WCAG 2.2 AA y de qué sigue encargándose tu app.",
        blocks: [
          {
            p: "SurfaceOne tiene como objetivo el **nivel AA de las WCAG 2.2**. Los componentes siguen las WAI-ARIA Authoring Practices, y este sitio de documentación se prueba con axe-core en cada página, en modo claro y oscuro.",
          },
          { h2: "Qué hacen los componentes" },
          {
            list: [
              'Usan primero elementos nativos —`<button>`, `<select>`, `<input type="checkbox">`— para que la compatibilidad con teclado y lectores de pantalla venga de serie.',
              'Implementan los patrones ARIA: revelación (`aria-expanded`, `aria-controls`), grupos de opciones con una sola parada de tabulación y teclas de flecha, menús, diálogos que atrapan y restauran el foco, y `role="progressbar"` con valores.',
              "Muestran un anillo de foco visible en cada parte interactiva (`--focus-ring`).",
              "Respetan `prefers-reduced-motion` y mantienen un contraste de texto de 4,5:1 o superior en todos los skins.",
            ],
          },
          { h2: "De qué se encarga tu app" },
          {
            list: [
              "Asigna un `aria-label` a cada botón que solo tenga icono.",
              "Etiqueta cada control de formulario: usa `soneFieldLabel` o un `<label for>`.",
              "Define `<html lang>` y un título de documento significativo para cada ruta.",
              "Anuncia los resultados asíncronos relevantes, por ejemplo con el toaster o una región live.",
            ],
          },
        ],
      },
      "design-rules": {
        title: "Reglas de diseño",
        description:
          "Cómo es una buena pantalla hecha con SurfaceOne: las reglas que sigue IndexOne, para todas las apps.",
        blocks: [
          {
            p: "Los tokens y los componentes dan a cada app las mismas piezas. Estas reglas dicen cómo combinarlas para que una pantalla de cualquier app de MonoOne se lea igual. Vienen de IndexOne, y el skin Surface está hecho para que sea fácil seguirlas.",
          },
          { h2: "Lo que toda pantalla debe hacer" },
          {
            list: [
              "**Una pregunta.** Escribe la pregunta de la pantalla en una frase antes de construirla. Lo más grande de la pantalla la responde.",
              "**Primero los datos.** El primer objeto real (una fila, una nota, una respuesta) empieza en el 30 % superior de una ventana de 1440×900. Búsqueda, filtros, pestañas y títulos comparten ese espacio, y un control que nadie necesita ahora va a un menú.",
              "**La tarea principal está a un clic.** Nómbrala y haz que sea el único botón relleno de la pantalla.",
              "**Palabras reales.** Usa las palabras que una persona usa en el trabajo. El estado interno nunca llega a la pantalla.",
              "**Estados reales.** Cada pantalla tiene sus estados vacío, de carga, de error y sin permiso. Un control desactivado sigue siendo legible y dice por qué está desactivado.",
            ],
          },
          { h2: "Patrones a evitar" },
          {
            list: [
              "**Etiquetas en mayúsculas espaciadas en cada sección.** Usa mayúscula inicial, 12–14 px, en gris. Como mucho una etiqueta en mayúsculas por pantalla.",
              "**Palabras de ingeniería** como «Synced to sequence 12». Di lo que obtiene la persona: «Al día».",
              "**Una empresa de ejemplo como placeholder.** Una etiqueta sobre el campo; el placeholder solo muestra el formato.",
              "**Una fila de botones contorneados iguales con uno destructivo entre ellos.** Una acción principal y el resto más discreto. La acción destructiva va al final, sola, y nombra su consecuencia.",
              "**Una píldora de estado junto a un botón de otra altura.** Una fila con una sola altura de control: el estado a la izquierda, la acción a la derecha.",
              "**Una tarjeta dentro de una tarjeta dentro de un diálogo.** Una sección es un título y un panel. Ningún panel dentro de otro.",
              "**Un icono en un cuadrado teñido o una píldora saturada.** Un icono gris de 16 px o ninguno; las píldoras usan un tinte pálido con texto oscuro del mismo tono.",
              "**El mismo estado en todas las filas.** Muestra un estado solo cuando difiere de lo normal o requiere acción.",
              "**Monoespaciada para fechas y duraciones.** Usa la fuente de texto con cifras tabulares. La monoespaciada es solo para IDs, claves y código.",
              "**Un nombre cortado para dejar sitio a sus detalles.** Gana el nombre; los detalles pasan a un tooltip o a una segunda línea.",
              "**Iconos de colores por tipo de objeto.** Un solo juego de iconos grises. El color solo marca estado o algo que requiere acción.",
              "**Interfaz antes que datos.** Ver «Primero los datos».",
              "**Un anillo de acento grueso en reposo.** Un anillo de foco fuerte solo para el teclado; un campo en reposo se queda tranquilo.",
              "**Guiones largos en etiquetas.** Etiquetas cortas: «Tus motores», no «Avanzado — tus propios motores en la nube».",
            ],
          },
          { h2: "Ajustes" },
          {
            list: [
              "Una vista cubre un área y su nombre es el título.",
              "Cada sección es un título, una línea de descripción y un panel de filas separadas por líneas finas.",
              "Un modelo de guardado por vista: cada control se guarda solo, o un botón Guardar por panel. Nunca ambos.",
              "Muestra lo que produce un ajuste, por ejemplo adónde va el texto o qué motor responde.",
              "Oculta las opciones que no aplican aquí.",
            ],
          },
          { h2: "Tipografía, color y superficies" },
          {
            list: [
              "Los títulos miden 18–24 px. Nada mide menos de 11 px.",
              "El color va en los datos, el estado y la única acción principal, no en la interfaz.",
              "Cada superficie lleva un borde o una sombra, nunca ambos. Solo lo que flota lleva sombra.",
              "Sin degradados, cristal ni brillos en fondos, botones, tarjetas o texto. La única excepción es el fondo pintado tras el cristal de la ventana, y el contenido nunca se apoya en él.",
              "Tablas y listas usan líneas y alineación: sin filas cebra ni bandas de cabecera, y los números alineados a la derecha.",
              "Los datos de ejemplo parecen reales y cuadran. Nada de Acme, Lorem ipsum ni Juan Pérez.",
            ],
          },
          { h2: "Antes de mostrar una pantalla" },
          {
            p: "Responde por escrito mirando capturas a 1440 y 1024 px:",
          },
          {
            list: [
              "¿Lo más grande responde la pregunta de la pantalla y se lee primero?",
              "¿Todos los bloques comparten los bordes izquierdo y derecho? ¿Hay una franja muerta o una tarjeta estirada?",
              "¿El color está solo en datos, estado y la acción principal?",
              "¿Hay palabras internas o de ingeniería?",
              "¿Aparece en esta pantalla alguno de los patrones a evitar?",
            ],
          },
          {
            p: "Corrige los tres peores y vuelve a mirar, tres rondas como máximo.",
          },
          { h2: "Productos de referencia" },
          {
            p: "Compara una pantalla con el producto indicado para su tipo de trabajo. Toma cómo ordenan, ponderan y espacian; no copies su marca. SurfaceOne sigue aportando los tokens y los componentes.",
          },
          {
            list: [
              "**Linear** — listas, filas, estados, ajustes, una interfaz discreta.",
              "**ClickUp** — jerarquía de espacios de trabajo, cambiar de vista sobre los mismos elementos.",
              "**Claude Desktop** — una conversación: hilo, compositor, fuentes, lista de conversaciones.",
              "**Codex desktop** — pasos de trabajo visibles, tareas largas, lista de conversaciones.",
            ],
          },
          {
            note: "Estas reglas adaptan las reglas de pantallas de Taste Skill (MIT, `github.com/Leonxlnx/taste-skill`). Los valores que las sostienen — un único radio de 12 px, filas tranquilas, una sola acción rellena — son los predeterminados del skin Surface; ver [Tema](/theme).",
          },
        ],
      },
      i18n: {
        title: "Internacionalización",
        description:
          "Traduce los textos integrados y admite cualquier sistema de escritura.",
        blocks: [
          {
            p: "Los componentes contienen muy poco texto propio, y cada texto integrado («Cerrar», «Mostrar más», «Descargando…») está marcado con `$localize`. Tradúcelos con el flujo de trabajo estándar de i18n de Angular:",
          },
          { code: "extractI18n" },
          {
            p: "Los plurales usan mensajes ICU y siguen las reglas de plural de la configuración regional activa. Las fechas y duraciones se formatean con `Intl`.",
          },
          { h2: "Idiomas de este sitio" },
          {
            p: "Esta documentación está disponible en English, Polski, Español, Italiano, Français, Português, Deutsch, 简体中文 y 日本語, los mismos idiomas que el sitio web de IndexOne.",
          },
        ],
      },
      mcp: {
        title: "Servidor MCP",
        description:
          "Da a Claude Code, Codex, GitHub Copilot, Cursor y Windsurf acceso directo a la documentación, la API y los tokens de SurfaceOne.",
        blocks: [
          {
            p: "`@surface-one/angular-mcp` es un servidor Model Context Protocol. Tu asistente de IA le pide la API exacta de un componente, un ejemplo que funciona, su código fuente y sus estilos, las guías, las plantillas de pantalla y las variables del tema, en lugar de adivinarlos. Todo va incluido en el paquete: funciona sin conexión y siempre coincide con tu versión.",
          },
          { h2: "Claude Code" },
          { code: "mcpClaude" },
          { h2: "Codex" },
          { code: "mcpCodex" },
          { p: "O añádelo a `~/.codex/config.toml`:" },
          { code: "mcpCodexToml" },
          { h2: "VS Code con GitHub Copilot" },
          { p: "Añade `.vscode/mcp.json` a tu proyecto:" },
          { code: "mcpVsCode" },
          { h2: "Cursor, Windsurf y Claude Desktop" },
          { code: "mcpJson" },
          { h2: "Herramientas" },
          {
            list: [
              "`list_components`: todas las familias de componentes con su punto de entrada y sus selectores.",
              "`get_component_docs`: descripción, importación, un ejemplo que funciona y la API completa. Acepta nombres, slugs, clases o selectores como `soneBtn`.",
              "`get_component_source_code` y `get_component_source_styles`: la implementación.",
              "`get_docs`: páginas de guía y notas de la versión.",
              "`get_theme_variables`: los valores de los tokens de cada skin en modo claro y oscuro.",
              "`list_templates` y `get_template`: pantallas completas para empezar.",
            ],
          },
          { h2: "Prueba a pedir" },
          {
            list: [
              "«Crea una página de ajustes con SurfaceOne: un interruptor, un selector y un botón de guardar.»",
              "«Muéstrame la API del diálogo de SurfaceOne.»",
              "«¿Qué tokens usa el skin Paper en modo oscuro?»",
            ],
          },
          {
            note: "Combina el servidor con las [skills para agentes](/guide/skills): las skills le indican a tu asistente cómo trabajar con SurfaceOne y el servidor le da los datos.",
          },
        ],
      },
      skills: {
        title: "Skills para agentes",
        description:
          "Instala las skills de SurfaceOne para Claude Code, OpenAI Codex y GitHub Copilot con un solo comando.",
        blocks: [
          {
            p: "Las skills para agentes son carpetas con un `SKILL.md` que un asistente carga cuando una tarea las necesita. Claude Code, Codex y GitHub Copilot comparten el formato, así que un solo paquete sirve para los tres.",
          },
          {
            list: [
              "`surface-one-angular`: crea pantallas con los componentes (configuración, puntos de entrada, selectores `sone-`, tokens, overlays y formularios), con el catálogo completo de componentes.",
              "`surface-one-theming`: skins, modo claro, oscuro y del sistema, acentos, sobrescritura de tokens y fuentes latin-ext.",
              "`surface-one-a11y-review`: una lista de comprobación de las WCAG 2.2 AA para pantallas de SurfaceOne.",
            ],
          },
          { h2: "Instalación" },
          { code: "skillsAdd" },
          { h2: "Dónde se instalan" },
          {
            list: [
              "**Claude Code**: `.claude/skills/` (globalmente `~/.claude/skills/`).",
              "**Codex**: `.agents/skills/` (globalmente `~/.agents/skills/`).",
              "**GitHub Copilot**: `.agents/skills/` (globalmente `~/.copilot/skills/`).",
            ],
          },
          {
            p: "Después de actualizar SurfaceOne, vuelve a ejecutar el comando con `--force` para refrescar las skills.",
          },
          {
            note: "Añade también el [servidor MCP](/guide/mcp): las skills usan sus herramientas cuando está disponible.",
          },
        ],
      },
      contributing: {
        title: "Cómo contribuir",
        description:
          "Ramas, Conventional Commits, pull requests y code owners.",
        blocks: [
          { p: "SurfaceOne sigue las mismas reglas que IndexOne." },
          { h2: "Ramas y commits" },
          {
            list: [
              "Los nombres de rama siguen el formato `<type>/<kebab-slug>`, por ejemplo `feat/sone-calendar`.",
              "Los encabezados de commit y los títulos de PR siguen Conventional Commits: `<type>(<scope>): <subject>`, con un máximo de 100 caracteres y el asunto en minúsculas.",
              "Sin atribuciones de ningún tipo: nada de líneas de coautoría de IA ni pies del tipo «generated with».",
            ],
          },
          { code: "commit" },
          { h2: "Pull requests" },
          {
            p: "El cuerpo de la PR es la plantilla del repositorio: una línea breve por cada cambio real, en inglés sencillo. Toda PR necesita la aprobación de un code owner.",
          },
          { h2: "Añadir un componente" },
          {
            list: [
              "Crea `packages/angular/<name>/` con el componente, `index.ts` y `ng-package.json`.",
              "Usa el prefijo de selector `sone-`, OnPush, inputs con signals y solo tokens.",
              "Añade `<name>.stories.ts` y registra el componente en el catálogo de la documentación con una demo.",
            ],
          },
        ],
      },
    },
  },
  theme: {
    title: "Tema",
    description:
      "Tokens de diseño, skins, modos de color y acentos de SurfaceOne, en directo.",
    lead: "Todos los valores de esta página se leen de los tokens en directo. Cambia los controles y todo el sitio se adapta.",
    controls: "Controles del tema",
    skin: "Skin",
    mode: "Modo",
    accent: "Acento",
    accentDefault: "Predeterminado del skin",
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
      teal: "Verde azulado",
      green: "Verde",
      orange: "Naranja",
      pink: "Rosa",
    },
    sections: {
      colors: "Roles de color",
      colorsLead:
        "Colores semánticos. Los componentes usan estos nombres, nunca un tono de la paleta.",
      chart: "Colores de gráficos",
      chartLead:
        "Ocho colores categóricos para series, carriles y tipos de nodo, una escala secuencial de cinco pasos y el par positivo / negativo. Cada uno mantiene al menos 3:1 sobre las superficies de tarjeta y de página en cada skin y modo.",
      palette: "Paletas de acento",
      typography: "Tipografía",
      typographyLead: "La escala tipográfica que comparten todos los skins.",
      radius: "Radio",
      spacing: "Espaciado",
      shadows: "Sombras",
      tokens: "Todos los tokens",
      tokensLead:
        "Los archivos de tokens de @surface-one/tokens y las propiedades personalizadas que declara cada uno.",
    },
    sample:
      "El veloz murciélago hindú comía feliz cardillo y kiwi — Zażółć gęślą jaźń",
    reset: "Restablecer",
  },
  templates: {
    title: "Plantillas",
    description:
      "Pantallas listas para usar compuestas con componentes de SurfaceOne: panel de control, chat con IA, ajustes, notas de reunión, inicio de sesión y registro, un formulario con validación, mensajes, un espacio de trabajo con dos barras laterales, un editor de markdown, multimedia, finanzas, un CRM, una tienda online, un tablero de sprint, un editor de flujos de trabajo, documentación, un registro de cambios y una landing page.",
    lead: "Pantallas completas creadas solo con el paquete. Cópialas como punto de partida.",
    view: "Ver plantilla",
    back: "Todas las plantillas",
    vueMissing: "Esta plantilla aún no tiene versión para Vue.",
    reactMissing: "Esta plantilla aún no tiene versión para React.",
    viewport: "Tamaño de pantalla",
    devices: {
      desktop: "Escritorio",
      tablet: "Tableta",
      phone: "Teléfono",
    },
    items: {
      dashboard: {
        title: "Panel de control",
        description:
          "Una estructura de app con barra lateral, encabezado de página, tarjetas de estadísticas y una tabla de datos.",
      },
      chat: {
        title: "Chat con IA",
        description:
          "Un hilo de asistente con mensajes, marcadores, sugerencias y un redactor.",
      },
      settings: {
        title: "Ajustes",
        description:
          "Preferencias agrupadas con campos, interruptores, tarjetas de opción y un secreto.",
      },
      notes: {
        title: "Notas de reunión",
        description:
          "Una grabación con reproductor de audio, transcripción y notas renderizadas.",
      },
      login: {
        title: "Inicio de sesión",
        description:
          "Una tarjeta de acceso con botones de Google, Apple y GitHub, formulario de correo y contraseña, validación y opción de recordar la sesión.",
      },
      signup: {
        title: "Registro",
        description:
          "Un registro a pantalla dividida con SSO, medidor de seguridad de la contraseña, reglas en vivo y términos.",
      },
      form: {
        title: "Validación de formularios",
        description:
          "Un formulario largo por secciones con validación reactiva, reglas entre campos y un resumen de errores que enlaza con cada campo.",
      },
      messages: {
        title: "Mensajes",
        description:
          "Una bandeja de mensajes directos con lista de conversaciones con búsqueda, burbujas, indicador de escritura y redactor.",
      },
      workspace: {
        title: "Dos barras laterales",
        description:
          "Un espacio de tareas con una barra de navegación plegable a la izquierda y una barra de detalles a la derecha.",
      },
      editor: {
        title: "Editor de markdown",
        description:
          "Un editor de documentos con lista de archivos, barra de formato, modos de escritura, dividido y vista previa, y guardado automático.",
      },
      media: {
        title: "Multimedia",
        description:
          "Un estudio de grabación con control de grabación, biblioteca de grabaciones, reproductor de audio, línea de tiempo por capítulos y transcripción en vivo.",
      },
      finances: {
        title: "Finanzas",
        description:
          "Un resumen financiero con selector de periodo, cifras clave, gráfico de flujo de caja, gastos por categoría, presupuestos, cuentas y tabla de transacciones.",
      },
      crm: {
        title: "CRM",
        description:
          "Un CRM de ventas con tablero del embudo de oportunidades, vista de lista, estadísticas del embudo y panel de detalle con registro de actividad.",
      },
      ecommerce: {
        title: "Comercio electrónico",
        description:
          "Una tienda online con filtros por categoría, una cuadrícula de productos con valoraciones y lista de deseos, una vista rápida del producto y un carrito con cantidades, código promocional y resumen del pedido.",
      },
      board: {
        title: "Tablero",
        description:
          "Un tablero de sprint al estilo de Jira con carriles, tarjetas de incidencias con tipo, prioridad, puntos de historia y responsable, filtros rápidos, arrastrar y soltar y un panel de detalle.",
      },
      workflow: {
        title: "Flujo de trabajo",
        description:
          "Un editor de automatizaciones: un lienzo de nodos con disparadores, condiciones y acciones, un dock de dibujo que se coloca en cualquier borde, un minimapa, un inspector y una ejecución de prueba.",
      },
      documentation: {
        title: "Documentación",
        description:
          "Una página de documentación con navegación agrupada y búsqueda, texto legible con un ejemplo de código, un aviso destacado y una lista de pasos, enlaces anterior / siguiente y un índice «En esta página» que sigue el desplazamiento.",
      },
      changelog: {
        title: "Registro de cambios",
        description:
          "Las notas de versión de un producto en una sola línea de tiempo: versión y fecha junto a cada lanzamiento, un breve resumen y listas de Añadido / Mejorado / Corregido, un filtro por tipo, un botón de suscripción y una lista fija de versiones a la izquierda para saltar directamente a cualquier lanzamiento.",
      },
      landing: {
        title: "Landing page",
        description:
          "Una landing page de producto hecha con los bloques de página: una cabecera con menú móvil, un hero con una tarjeta de vista previa, una sección de funciones, planes de precios y un pie con columnas de enlaces.",
      },
    },
  },
  changelog: {
    title: "Registro de cambios",
    description:
      "Cada versión de SurfaceOne, de la más reciente a la más antigua: nuevos componentes, correcciones y cambios incompatibles, con la fecha de cada versión.",
    eyebrow: "Registro de cambios",
    heading: "Novedades de SurfaceOne",
    lead: "Cada versión del sistema de diseño, de la más reciente a la más antigua. Los tokens, los componentes de Angular, el servidor MCP y las skills comparten una única versión.",
    npm: "Instalar desde npm",
    github: "Todas las versiones en GitHub",
    latest: "Última",
    englishNote: "Las notas de la versión se publican en inglés.",
    versions: "Versiones",
    show: "Mostrar cambios",
    all: "Todos",
    features: "Novedades",
    fixes: "Correcciones",
    docs: "Documentación",
    breaking: "Cambios incompatibles",
    empty: "No hay versiones con este tipo de cambio.",
  },
  notFound: {
    title: "Página no encontrada",
    description: "La página que buscas no existe.",
    back: "Volver al inicio",
  },
};
