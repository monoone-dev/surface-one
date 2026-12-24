import type { Messages } from "./en";

export const it: Messages = {
  meta: {
    siteName: "SurfaceOne",
    tagline: "Componenti sobri e accessibili per Angular, Vue e React",
    description:
      "SurfaceOne è un design system accessibile per Angular, Vue / Nuxt e React / Next.js: oltre 70 famiglie di componenti, design token indipendenti dal framework, sei skin in modalità chiara e scura e font con copertura latin-ext completa.",
  },
  a11y: {
    skipToContent: "Vai al contenuto",
    mainNav: "Principale",
    sectionNav: "Sezione",
    breadcrumb: "Percorso di navigazione",
    openMenu: "Apri menu",
    closeMenu: "Chiudi menu",
    language: "Lingua",
    colorMode: "Modalità colore",
    externalLink: "(si apre in una nuova scheda)",
    copyCode: "Copia codice",
    codeSample: "Codice {lang}",
    copied: "Copiato",
    onThisPage: "In questa pagina",
    preview: "Anteprima dal vivo",
  },
  nav: {
    home: "Home",
    components: "Componenti",
    guide: "Guida",
    theme: "Tema",
    templates: "Modelli",
    changelog: "Novità",
    storybook: "Storybook",
    github: "GitHub",
  },
  colorMode: {
    system: "Sistema",
    light: "Chiaro",
    dark: "Scuro",
  },
  footer: {
    madeBy: "Realizzato da {brand}.",
    license: "Distribuito con licenza MIT.",
    resources: "Risorse",
    project: "Progetto",
    changelog: "Registro delle modifiche",
    contributing: "Come contribuire",
  },
  home: {
    title: "SurfaceOne — design system per Angular, Vue e React",
    eyebrow: "Ora anche con React e Next.js",
    heading: "Crea interfacce pacate e accessibili con SurfaceOne",
    lead: "Componenti basati sui signal per Angular, Vue / Nuxt e React / Next.js, design token indipendenti dal framework e sei skin curate in chiaro e scuro — accessibili per impostazione predefinita e pronti per qualsiasi app.",
    getStarted: "Inizia",
    browseComponents: "Esplora i componenti",
    openStorybook: "Apri Storybook",
    installLabel: "Installa",
    stats: {
      components: "famiglie di componenti",
      symbols: "componenti e direttive",
      skins: "skin × chiaro/scuro",
      locales: "lingue della documentazione",
    },
    featuresTitle: "Tutto ciò che serve all'interfaccia di un prodotto",
    features: {
      tokens: {
        title: "Prima i token",
        body: "Ogni colore, raggio, spaziatura e ombra è una proprietà personalizzata CSS. I componenti leggono i token, mai valori fissi.",
      },
      skins: {
        title: "Sei skin, due modalità",
        body: "Surface, Linen, Studio, Paper, Minimalist e Neumorphism ridichiarano gli stessi token. Chiaro, scuro o sistema, con un solo attributo.",
      },
      a11y: {
        title: "Accessibile per impostazione predefinita",
        body: "Pulsanti veri, pattern ARIA dalle pratiche WAI-ARIA, focus visibile, movimento ridotto e contrasto AA.",
      },
      signals: {
        title: "Signal e zoneless",
        body: "Standalone, OnPush, input e model basati sui signal. Funziona con Angular zoneless e con il rendering lato server.",
      },
      fonts: {
        title: "latin-ext ovunque",
        body: "Ogni font incluso contiene i sottoinsiemi latin e latin-ext, così ą, ł, ő, ř e ș non cambiano mai font a metà parola.",
      },
      frameworks: {
        title: "Un sistema, tre framework",
        body: "I token risiedono in un pacchetto indipendente dal framework. Angular, Vue / Nuxt e React / Next.js generano lo stesso markup sulle stesse fondamenta.",
      },
    },
    showcaseTitle: "Un assaggio dei componenti",
    showcaseLead:
      "Tutto ciò che vedi qui sotto è il pacchetto reale, renderizzato dal vivo con il tema che hai scelto.",
    ctaTitle: "Realizza la tua prossima schermata con SurfaceOne",
    ctaBody: "Installa il pacchetto, carica i token e inizia a comporre.",
    frameworks: {
      label: "Framework",
      angular: "Angular",
      vue: "Vue / Nuxt",
      react: "React / Next.js",
      installStep: "Installa",
      setupAngular: "Carica gli stili in angular.json",
      setupVue: "Aggiungi il modulo Nuxt (o il plugin SurfaceOne in Vue puro)",
      setupReact:
        "Importa gli stili una sola volta, nel layout radice (Next.js) o in main.tsx",
      worksWith: "Funziona con",
    },
    previewLabel:
      "Anteprima dal vivo costruita con i componenti SurfaceOne: una scheda dei ricavi con una sparkline, i membri del team con i loro ruoli, gli interruttori delle notifiche e una chat IA.",
  },
  components: {
    title: "Componenti",
    description:
      "Tutti i componenti di SurfaceOne, raggruppati per ruolo: layout, elementi, moduli, dati, navigazione, overlay, blocchi di pagina, chat IA, editor, media e flow.",
    lead: "Ogni componente ha un proprio entry point, così un'app include nel bundle solo ciò che importa.",
    filterLabel: "Filtra componenti",
    filterPlaceholder: "Filtra per nome…",
    filterClear: "Cancella il filtro",
    noResults: "Nessun componente corrisponde a «{query}».",
    count: "{count} componenti",
    categories: {
      layout: {
        name: "Layout",
        description:
          "Struttura una schermata: barre laterali, schede e separatori.",
      },
      element: {
        name: "Elemento",
        description: "I piccoli mattoni: pulsanti, badge, avvisi e indicatori.",
      },
      form: {
        name: "Modulo",
        description:
          "Campi, menu di selezione, interruttori, cursori e controlli di scelta.",
      },
      data: {
        name: "Dati",
        description: "Mostra record: tabelle, elementi, elenchi e stati vuoti.",
      },
      navigation: {
        name: "Navigazione",
        description: "Muoviti tra le gerarchie.",
      },
      overlay: {
        name: "Overlay",
        description: "Dialoghi, pannelli, menu, tooltip e toast.",
      },
      page: {
        name: "Pagina",
        description: "Intestazioni e azioni di una route.",
      },
      chat: {
        name: "Chat IA",
        description:
          "Thread, messaggi, fumetti e indicatori di stato per assistenti.",
      },
      editor: {
        name: "Editor",
        description: "Visualizza e scrivi markdown.",
      },
      media: {
        name: "Media",
        description: "Registrazione, riproduzione, trascrizioni e timeline.",
      },
      flow: {
        name: "Flow",
        description:
          "Disegna diagrammi e workflow: una tela di nodi con collegamenti, controlli, una minimappa e un dock di strumenti.",
      },
    },
    page: {
      import: "Importazione",
      usage: "Utilizzo",
      api: "Riferimento API",
      selector: "Selettore",
      exportAs: "Esporta come",
      inputs: "Input",
      outputs: "Output",
      name: "Nome",
      type: "Tipo",
      default: "Predefinito",
      required: "obbligatorio",
      twoWay: "bidirezionale",
      noInputs: "Nessun input.",
      openInStorybook: "Apri in Storybook",
      viewSource: "Visualizza sorgente",
      previous: "Precedente",
      next: "Successivo",
      preview: "Anteprima",
      code: "Codice",
      framework: "Framework",
      vueMissing: "Non esiste ancora un componente Vue.",
      vueReadme: "Scopri cosa include il pacchetto Vue",
      nuxtNote:
        "In Nuxt, aggiungi `@surface-one/vue/nuxt` a `modules` in `nuxt.config.ts`: importa automaticamente ogni componente `Sone*`, quindi l’import qui sopra è facoltativo.",
      reactMissing: "Non esiste ancora un componente React.",
      reactReadme: "Scopri cosa include il pacchetto React",
      availability: "Disponibile in",
      available: "disponibile",
      unavailable: "non ancora disponibile",
      nativeAvailable: "È disponibile in React Native.",
      nativeMissing: "Non è ancora disponibile in React Native.",
      nextNote:
        'In Next.js, usa i componenti direttamente dai server component: quelli con stato sono marcati `"use client"` nel pacchetto.',
      kind: {
        component: "Componente",
        directive: "Direttiva",
        pipe: "Pipe",
      },
    },
    diagrams: {
      title: "Diagrammi",
      intro:
        "Un blocco di codice `mermaid` viene disegnato come diagramma quando l'app passa a SurfaceOne il suo Mermaid; altrimenti resta un blocco di codice. Installa `mermaid` 11.15.0 o successivo e aggiungi il loader una volta. Mermaid viene caricato solo quando nella pagina c'è un diagramma.",
      types:
        "Vengono disegnati: diagrammi di flusso, di sequenza, di stato, entità-relazione e delle classi, mappe mentali e linee temporali. Gli altri tipi (come `gantt` e i grafici numerici), i contenuti non consentiti e i diagrammi con errori mostrano il sorgente con una breve nota.",
      safety:
        "Il sorgente è trattato come non attendibile: Mermaid gira in modalità `strict` senza HTML nelle etichette, le direttive e le istruzioni di stile vengono rimosse, tutto ciò che potrebbe scaricare un file è rifiutato e il disegno viene ripulito di nuovo prima di arrivare nella pagina. Nell'editor il diagramma resta codice modificabile ed è disegnato nell'anteprima.",
      native:
        "React Native non ha `sone-markdown`: usa `SoneMermaidDiagram` per i blocchi `mermaid` della tua vista markdown. Mermaid ha bisogno di un DOM, quindi gli passi una tela: sul telefono un componente DOM di Expo attorno a `SoneDiagramDomCanvas` (installa `mermaid` e `dompurify`).",
    },
    entries: {
      sidebar:
        "Una barra laterale dell'applicazione comprimibile con intestazione, gruppi, menu, badge, una barra compatta e un'area di contenuto inserita: il Sidebar di shadcn/ui per Angular.",
      card: "Una superficie che raggruppa contenuti correlati, con intestazione, titolo, descrizione, azione, contenuto e piè di pagina.",
      separator:
        "Una linea sottile di un pixel tra i contenuti, orizzontale o verticale, decorativa o semantica.",
      "scroll-area":
        "Un contenitore di scorrimento con barre sottili nei colori dei token e lo scorrimento nativo del browser: verticale, orizzontale o entrambi, raggiungibile da tastiera quando il contenuto trabocca, con bordi sfumati opzionali.",
      resizable:
        "Pannelli affiancati o impilati con maniglie tra loro: trascinali o usa la tastiera del divisore di finestre di WAI-ARIA, con dimensioni minime e massime, pannelli comprimibili, dimensioni bidirezionali e salvataggio opzionale.",
      collapsible:
        "Mostra e nasconde una regione con un attivatore che mantiene sincronizzati aria-expanded e aria-controls.",
      disclosure:
        "Una sezione a rivelazione progressiva che segue il pattern Disclosure di WAI-ARIA.",
      accordion:
        "Sezioni impilate che mostrano e nascondono il proprio contenuto, una o più alla volta, secondo il pattern Accordion di WAI-ARIA.",
      breadcrumb:
        "Il percorso di link dalla home page a quella corrente, con separatori, puntini di sospensione per gli elementi compressi e link compatibili con il router.",
      "navigation-menu":
        "Navigazione del sito: link e attivatori in un nav, ciascuno dei quali mostra un pannello di link con un clic, al passaggio del puntatore o da tastiera; pulsanti di espansione e veri link, non un menu ARIA.",
      "app-bar":
        "La barra superiore di una schermata: un pulsante o un link per tornare indietro, il titolo come vera intestazione con un sottotitolo e azioni finali, in un header che può restare fisso in alto e rispetta il notch.",
      "tab-bar":
        "Navigazione inferiore in stile mobile: link o pulsanti con icone e l’etichetta della scheda attiva, come pillola fluttuante o barra a tutta larghezza che rispetta l’indicatore home.",
      rail: "Una colonna stretta di pulsanti a icona accanto alla pagina per i luoghi dell’app, con il luogo attuale in rilievo, tooltip e badge «occupato», «attenzione» o «ok».",
      "tab-strip":
        "Schede di documento per una finestra desktop: un punto di stato e una nota per scheda, pulsanti di chiusura e nuova scheda, frecce e Canc o ⌘W per chiudere.",
      mark: "Un marchio di app o di fonte: una piccola tessera arrotondata con un gradiente in una di dodici tonalità e un glifo bianco, in una misura predefinita o qualsiasi.",
      pagination:
        "Navigazione tra pagine con pulsanti precedente e successivo, la pagina corrente evidenziata e puntini di sospensione per le pagine saltate: link componibili o un componente pronto all’uso guidato dal numero di pagine.",
      alert:
        "Un riquadro per informazioni importanti, con titolo, descrizione, azione e cinque toni.",
      avatar:
        "Un'immagine utente con le iniziali come alternativa e un glifo generico quando non si è connessi.",
      "avatar-group":
        "Avatar sovrapposti con un «+N» per gli altri: persone con immagine o iniziali, oppure avatar figli, limitati da max, come un unico gruppo con un nome.",
      badge:
        "Un'etichetta compatta per stati, conteggi o tag, con sei varianti e quattro tinte di stato.",
      banner:
        "Un avviso di stato su una riga con un glifo iniziale; errori e avvisi vengono annunciati agli screen reader.",
      "bar-chart":
        "Un grafico a colonne per una serie breve con etichette dell’asse, tooltip al passaggio e al focus, navigazione con le frecce e una tabella dati nascosta per gli screen reader.",
      "line-chart":
        "Una o più serie su categorie o nel tempo: linee rette o smussate, un asse dei valori con tacche tonde, punti, legenda e tooltip, con focus itinerante e una tabella di dati nascosta.",
      "area-chart":
        "Serie disegnate come aree piene, sovrapposte o impilate, con asse, legenda, tooltip, focus itinerante e tabella di dati nascosta del grafico a linee.",
      "donut-chart":
        "Le parti di un intero come un anello: un segmento per parte, il totale al centro, una legenda con i valori e segmenti da evidenziare col puntatore o scorrere con le frecce.",
      "bar-list":
        "Un elenco ordinato di barre orizzontali con etichetta e il valore accanto, scalate sul valore massimo o sul totale; l’etichetta può essere qualsiasi template.",
      button:
        "L'unico pulsante: sei varianti, quattro dimensioni di testo e quattro dimensioni di icona quadrata, più i gruppi di pulsanti.",
      icon: "Glifi SVG inline disegnati in currentColor: nessun font di icone, nessuna richiesta aggiuntiva.",
      kbd: "Tasti e combinazioni di tasti.",
      logo: "I marchi di SurfaceOne, IndexOne e Ivy, che cambiano con la modalità colore.",
      progress:
        "Una barra di avanzamento lineare, determinata o indeterminata, con un ruolo progressbar accessibile.",
      "download-progress":
        "Una barra di avanzamento con una didascalia aggiornata in tempo reale e un'azione di annullamento facoltativa.",
      meter:
        "Un indicatore segmentato per quantità ordinali approssimative, come precisione o velocità.",
      skeleton:
        "Un segnaposto pulsante, dimensionato dal contenitore, durante il caricamento dei contenuti.",
      sparkline:
        "Un grafico a linea, area, barre o calore grande quanto una parola, senza assi, in un unico SVG allungato; decorativo di default o un’immagine con un riepilogo letto.",
      spinner:
        "Un indicatore di caricamento rotante disegnato in currentColor, di qualsiasi dimensione.",
      "status-dot":
        "Un piccolo punto di stato rotondo in un tono semantico, con pulsazione e nome accessibile facoltativi.",
      input:
        "Campi, etichette, descrizioni, errori e gruppi di input con elementi aggiuntivi: input nativi con lo stile del sistema.",
      "image-picker":
        "Un campo immagine cliccabile sopra un input file nativo: un segnaposto tratteggiato, poi l’anteprima con pulsanti per cambiare e rimuovere, che contiene il file scelto o l’URL di un’immagine salvata.",
      select:
        "Un select nativo come controllo di modulo con opzioni proiettate.",
      calendar:
        "Una griglia mensile per scegliere una data, un intervallo o più date, con i tasti della griglia di date WAI-ARIA, minimo e massimo, giorni disattivati e nomi dei mesi da Intl.",
      "date-picker":
        "Un pulsante che mostra una data e apre un calendario in un popover, per una data o un intervallo, come controllo di modulo con formattazione Intl.",
      combobox:
        "Un campo di testo che filtra un elenco di opzioni mentre scrivi, con gruppi, stato vuoto, selezione multipla come chip e i tasti combobox di WAI-ARIA, come controllo di modulo.",
      checkbox:
        "La casella di controllo nativa con stato indeterminato, abbinata alla sua etichetta tramite un campo, per moduli ed elenchi «seleziona tutto».",
      "radio-group":
        "Un insieme di pulsanti di opzione nativi che condividono un nome e un valore, con i tasti freccia e un solo arresto di Tab, come controllo di modulo.",
      switch:
        "Un interruttore on/off che funziona come controllo di modulo, in due dimensioni.",
      slider:
        "Un cursore di intervallo con riempimento nel colore d'accento e una maniglia rotonda, utilizzabile come controllo di modulo.",
      "power-slider":
        "Una scala discreta come controllo di intervallo, con anteprima durante il trascinamento e conferma al rilascio.",
      segmented:
        "Un controllo segmentato a scelta singola generato dai dati: il pattern Chiaro / Scuro / Sistema.",
      "toggle-group":
        "Toggle, gruppi di toggle e schede con focus mobile e qualsiasi orientamento.",
      "choice-card":
        "Schede di scelta ricche in cui l'intera scheda è l'opzione, con un solo punto di tabulazione e navigazione con le frecce.",
      "secret-field":
        "Inserisci, salva e cancella un segreto, come una chiave API, con uno stato impostato / non impostato.",
      "copy-button":
        "Copia un valore negli appunti con una breve conferma «Copiato» che sentono anche i lettori di schermo.",
      "input-otp":
        "Un campo per codici monouso: un solo campo reale disegnato come caselle separate, così incolla, compilazione automatica e lettori di schermo funzionano e basta.",
      "password-input":
        "Un campo password con un interruttore mostra / nascondi, come controllo di modulo.",
      stepper:
        "L’avanzamento in un flusso a più passaggi come punti o passaggi numerati, con il contatore «Passaggio x di y».",
      rating:
        "Stelle per un punteggio: un'immagine di sola lettura con frazioni o un gruppo radio per valutare da tastiera, come controllo di modulo.",
      textarea:
        "Il campo nativo su più righe con l'aspetto della skin: altezza automatica tra un numero minimo e massimo di righe, stato non valido e un contatore di caratteri che annuncia quanti ne restano.",
      "file-upload":
        "Un'area di rilascio attorno al campo file nativo: fai clic o trascina i file, controllati in base ai tipi accettati e ai limiti di dimensione e numero, poi elencati con dimensione, anteprima dell'immagine e pulsante per rimuoverli.",
      "input-number":
        "Un campo numerico con pulsanti meno e più: uno spinbutton con frecce, Pag su / giù e Home / Fine, limitato a min e max, come controllo di modulo.",
      flow: "Una tela di nodi per diagrammi e workflow: nodi trascinabili, collegamenti curvi con etichette, maniglie di connessione, pan e zoom, controlli e una minimappa.",
      dock: "Una barra di strumenti di disegno agganciata al bordo superiore, inferiore, sinistro o destro di una tela, con navigazione da frecce e tooltip.",
      confirm:
        "Una conferma in linea al posto di una modale: titolo, descrizione ed errore, prima Annulla poi Conferma, focus sull’azione, Esc annulla e stato di attesa.",
      "search-field":
        "Un campo di ricerca con lente e pulsante per cancellare; Invio invia ed Esc cancella. Funziona come controllo di modulo.",
      "collapsible-section":
        "Una sezione con titolo che si richiude: un pulsante d’intestazione con freccia, sottotitolo e conteggio, e il contenuto sotto.",
      "filter-chips":
        "Pulsanti di filtro a scelta singola generati dai dati, come chip o schede, con un conteggio per opzione e navigazione con le frecce.",
      "section-heading":
        "La riga d’intestazione di una sezione: un vero h2–h4 con il solo titolo come nome (il conteggio opzionale viene letto dopo), con azioni in fondo.",
      "load-more":
        "Il pulsante «Mostra altro» in fondo a un elenco paginato, con il numero rimanente, uno stato di caricamento e un nuovo tentativo dopo un errore.",
      "tag-input":
        "Scrivi tag come chip rimovibili: Invio o una virgola ne aggiunge uno, Backspace rimuove l’ultimo; funziona come controllo di modulo.",
      table:
        "Una tabella di dati densa definita da template di colonna, con didascalie e uno stato vuoto.",
      "data-table":
        "Una tabella guidata dai dati costruita su Table: colonne ordinabili, un filtro globale, paginazione, selezione delle righe con caselle di controllo, un menu di visibilità delle colonne e stati di caricamento e vuoto.",
      carousel:
        "Slide in una traccia con scroll-snap e senza dipendenze: Precedente e Successiva, punti opzionali, swipe e tasti freccia, ciclo continuo, più slide per vista e riproduzione automatica opzionale che si mette in pausa al passaggio del puntatore e al focus, secondo il pattern Carousel di WAI-ARIA.",
      item: "Una riga con media, titolo, descrizione e azioni, per elenchi e impostazioni.",
      "empty-state": "Spiega una vista vuota e propone il passo successivo.",
      graph:
        "Un diagramma di rete interattivo su canvas: layout a forze, a cluster e a livelli, panoramica e zoom, navigazione da tastiera e un elenco dei nodi.",
      "source-list":
        "Un elenco di fonti con titolo, sotto forma di chip o righe, con un pulsante per mostrarne di più. Oppure raccolte in un solo chip con marchi sovrapposti e un conteggio che apre l'elenco.",
      "chart-legend":
        "Campioni di colore e una legenda del grafico i cui elementi possono attivare e disattivare le serie.",
      "stacked-bar":
        "Una barra divisa nelle parti di un totale, con traccia residua opzionale, legenda e un riepilogo per gli screen reader.",
      stat: "Cifre chiave in un elenco di descrizioni: etichetta, valore, nota e tendenza, come card, riquadri incassati o una semplice riga.",
      command:
        "Un elenco e una palette di comandi con ricerca: campo combobox, opzioni evidenziate da tastiera, gruppi e filtro integrato.",
      tree: "Navigazione da tastiera per un albero di righe: frecce, espandi e comprimi, ricerca durante la digitazione e una sola fermata di Tab, secondo il pattern tree di WAI-ARIA.",
      "tree-row":
        "Una riga di un albero di file con rientro, pulsante di espansione, selezione e azioni.",
      dialog:
        "Dialoghi modali e dialoghi di avviso con gestione del focus e chiusura con Esc o clic sullo sfondo.",
      sheet: "Un pannello modale ancorato a qualsiasi bordo della finestra.",
      drawer:
        "Uno Sheet che si chiude con uno swipe: un pannello dal basso o da qualsiasi bordo con una maniglia, chiusura a scorrimento e punti di aggancio opzionali, mantenendo la cattura del focus, Escape e lo sfondo oscurato dello Sheet.",
      menu: "Menu a discesa con gruppi, etichette, scorciatoie, voci a casella di controllo e radio, e sottomenu.",
      "context-menu":
        "Gli elementi, i sottomenu e i tasti della famiglia dei menu, aperti dove servono: con il clic destro accanto al puntatore, con una pressione prolungata sotto il dito o con il tasto menu contestuale e Maiusc+F10.",
      menubar:
        "Una barra dei menu in stile desktop costruita con la famiglia dei menu: una sola tappa di tabulazione, frecce tra i menu e verso quelli vicini, e cambio al passaggio del puntatore quando un menu è aperto.",
      popover:
        "Un pannello non modale ancorato al suo attivatore, posizionato su qualsiasi lato, che prende il focus e si chiude con Esc o con un clic all'esterno.",
      "hover-card":
        "Una scheda di anteprima per un link, mostrata al passaggio del puntatore o al focus da tastiera dopo un breve ritardo e aperta finché il puntatore resta sul link o sulla scheda; non modale, sui touchscreen si apre con un tocco.",
      "row-menu":
        "Il menu a discesa con i puntini di sospensione per le azioni di riga, con gestione dei clic esterni e della tastiera.",
      tooltip:
        "Un tooltip al passaggio del mouse e al focus per i controlli con sola icona, su qualsiasi lato, con freccia facoltativa.",
      toaster:
        "Notifiche toast impilate con azioni e chiusura: la coda è gestita dall'app.",
      "page-header":
        "Il blocco del titolo di una route con occhiello, titolo, descrizione e azioni.",
      "page-actions":
        "Le azioni nell'intestazione di una pagina documento: stato, un controllo principale e un menu di overflow.",
      "page-hero":
        "Il blocco d’apertura di una landing page: un occhiello, il titolo come vera intestazione, una descrizione e link di invito all’azione, con media accanto o sotto e lati invertibili.",
      "page-section":
        "Una sezione di una landing page: un’icona, un occhiello, il titolo come vera intestazione, una descrizione, una griglia di funzionalità con icone e link, e media accanto o sotto.",
      "pricing-plan":
        "I piani di una pagina prezzi: un titolo con badge, il prezzo (barrato quando lo sostituisce uno sconto) con la fatturazione, un elenco di funzionalità con spunte, un invito all’azione e le condizioni, con un piano in evidenza.",
      "page-footer":
        "Il piè di pagina di un sito: il tuo brand, colonne di link con titolo in una navigazione con nome e una riga inferiore con il copyright e i tuoi contenuti, in un elemento footer.",
      "page-site-header":
        "L’intestazione di un sito: un logo, la navigazione e le azioni, con un pulsante menu che sugli schermi stretti apre la navigazione in un pannello Sheet, in un header che può restare fisso in alto.",
      chat: "L'anatomia completa della chat: pannello, thread, messaggi, compositore, invio, suggerimenti e indicatore di digitazione. Gli allegati stanno sopra il campo come piccole schede che si possono rimuovere.",
      terminal:
        "Una conversazione con un agente come terminale: un log monospaziato in cui le tue righe risaltano, l'attività degli strumenti discreta, uno stato dal vivo che dice chi lavora e da quanto, e un prompt.",
      "agent-chat":
        "La stessa conversazione con un agente come chat: i tuoi messaggi in fumetti d'accento, gli agenti sotto i loro avatar, l'attività degli strumenti discreta, uno stato di lavoro dal vivo e un campo di scrittura. Si scambia con Terminal parte per parte. Una domanda dell'agente con righe di risposta e tasti numerici, e una riga compressa «Ha pensato per N secondi».",
      "chat-history":
        "Le conversazioni salvate con l’assistente: filtra per titolo, aprine una e raggruppale per data in una barra laterale, con stati di caricamento, vuoto ed errore.",
      message:
        "Una voce di un thread: avatar, intestazione, fumetti e piè di pagina, allineati all'inizio o alla fine.",
      bubble:
        "Il fumetto di un messaggio, nelle varianti default, secondary, muted e ghost.",
      marker:
        "Una riga di stato in un thread, come «Sto pensando…» o «Cercato in 4 note».",
      markdown:
        "Visualizza markdown in stile GitHub come testo e modificalo con barra degli strumenti, anteprima dal vivo e vista divisa. I blocchi Mermaid possono essere disegnati come diagrammi.",
      "audio-player":
        "Un lettore di registrazioni compatto con salto, avanzamento, tempo e velocità di riproduzione.",
      recording:
        "Pulsante di registrazione, interruttore del microfono, indicatore di livello, sfera di stato, cronometro, indicatore di registrazione e stato di elaborazione per interfacce di acquisizione.",
      "speaker-chip":
        "Le iniziali di chi parla in un avatar del colore del suo ruolo e il suo nome, ricavati da un’unica chiave del parlante della trascrizione.",
      transcript:
        "Una trascrizione raggruppata per turni, in cui un clic porta al punto corrispondente.",
      "side-panel":
        "Un pannello agganciato accanto alla pagina, con intestazione, titolo, azioni, pulsante di chiusura e corpo scorrevole.",
      "floating-bar":
        "La pillola che fluttua sopra ogni app mentre la registrazione è pronta, in corso o in elaborazione, con un pulsante di chiusura.",
      "live-transcript":
        "Il registro dei sottotitoli di una registrazione in corso.",
      timeline:
        "Corsie di blocchi e una fascia dei capitoli su un'unica scala temporale, con indicatore di riproduzione, capitoli e legenda.",
    },
  },
  guide: {
    title: "Guida",
    description:
      "Scopri come installare, personalizzare e usare SurfaceOne in un'app Angular.",
    pages: {
      introduction: {
        title: "Introduzione",
        description:
          "Che cos'è SurfaceOne, su cosa si basa e come si combinano i pacchetti.",
        blocks: [
          {
            p: "SurfaceOne è il design system alla base di IndexOne, estratto in pacchetti utilizzabili da qualsiasi app. Si basa sulle convenzioni di **shadcn/ui**, portate in Angular tramite l'anatomia di **spartan/ui**, e legge ogni valore dai design token.",
          },
          { h2: "Pacchetti" },
          {
            list: [
              "`@surface-one/tokens`: CSS indipendente dal framework con i token, le sei skin in chiaro e scuro, i colori d'accento e i font latin-ext.",
              "`@surface-one/angular`: i componenti. Ogni famiglia di componenti ha un proprio entry point, come `@surface-one/angular/button`.",
            ],
          },
          {
            p: "`@surface-one/vue` porta gli stessi componenti in Vue 3 e Nuxt (con il modulo `@surface-one/vue/nuxt`), e `@surface-one/react` in React 19 e Next.js. Tutti condividono `@surface-one/tokens`, così un tema ha lo stesso aspetto in ogni framework.",
          },
          {
            p: "`@surface-one/react-native` li porta su iOS e Android, con gli stessi token risolti per React Native. Vedi [React Native](/guide/react-native).",
          },
          { h2: "Basato su spartan/ui, shadcn/ui e Nuxt UI" },
          {
            list: [
              "**spartan/ui** (ng-spartan): l'anatomia Angular, ovvero parti basate su direttive, nomi degli input e comportamento.",
              "**shadcn/ui**: il nucleo visivo, ovvero varianti, dimensioni e gli stili su cui si basano le nostre skin.",
              "**Nuxt UI**: la documentazione, ovvero categorie di componenti, template, il server MCP e le skill per agenti.",
            ],
          },
          { h2: "Principi" },
          {
            list: [
              "**Solo token.** I componenti usano `var(--token)`; una skin ridichiara i token e non crea mai un fork di un componente.",
              "**Prima il nativo.** Un pulsante è un `<button>`, un menu di selezione è un `<select>`. ARIA colma le lacune lasciate dall'HTML nativo.",
              "**Signal e zoneless.** Componenti standalone, OnPush, input, model e output basati sui signal.",
              "**Isole opache su un'unica lastra di vetro.** Il contenuto sta sempre su una superficie opaca; solo la cornice dell'app lascia vedere lo sfondo dipinto e nulla è sfocato: un'interfaccia pacata con un accento discreto.",
            ],
          },
          { h2: "Convenzioni di denominazione" },
          {
            p: "Ogni selettore di elemento inizia con `sone-` (`<sone-dialog>`, `<sone-switch>`) e ogni direttiva di attributo con `sone` (`button[soneBtn]`, `[soneCard]`). I simboli TypeScript iniziano con `Sone`.",
          },
          {
            note: "Vuoi esplorare ogni stato di un componente? [Storybook](/storybook/) li mostra uno per uno con controlli dal vivo.",
          },
        ],
      },
      installation: {
        title: "Installazione",
        description:
          "Aggiungi SurfaceOne a un'applicazione Angular 22 in tre passaggi.",
        blocks: [
          { h2: "1. Installa i pacchetti" },
          { code: "install" },
          {
            p: "L'entry point markdown richiede anche le sue peer dependency facoltative (`marked`, `dompurify` e i pacchetti `@codemirror/*`). Installale solo se importi `@surface-one/angular/markdown`. Aggiungi `mermaid` solo se vuoi i [diagrammi](/components/markdown).",
          },
          { h2: "2. Carica gli stili" },
          {
            p: "Aggiungi i token e il foglio di stile dei componenti all'array `styles` del tuo target di build, prima i token:",
          },
          { code: "angularJson" },
          {
            p: "Gli stili dei componenti sono globali di proposito: la maggior parte delle parti viene proiettata o resa in un portale, dove l'incapsulamento emulato non arriva.",
          },
          { h2: "3. Abilita la localizzazione" },
          {
            p: "I componenti contrassegnano i propri testi integrati (come «Chiudi») con `$localize`, quindi aggiungi il polyfill:",
          },
          { code: "localize" },
          { h2: "Usa un componente" },
          { code: "usage" },
          {
            p: "Poi scegli una skin e una modalità colore nella pagina [Tema](/theme).",
          },
        ],
      },
      "react-native": {
        title: "React Native",
        description:
          "Usa i componenti SurfaceOne in un'app React Native o Expo, con il tema degli stessi token e delle stesse skin.",
        blocks: [
          {
            p: "`@surface-one/react-native` porta i componenti su iOS e Android. Usa gli stessi nomi `Sone*` e le stesse props del pacchetto React ovunque abbiano senso su un telefono, con gli stessi ruoli, nomi e stati per gli screen reader. React Native non ha CSS, quindi ogni token viene risolto in anticipo per ogni skin, modalità colore e accento, e un provider passa i valori a ogni componente.",
          },
          { h2: "1. Installa i pacchetti" },
          { p: "In un'app Expo (SDK 53 o successivo):" },
          { code: "installExpo" },
          {
            p: "In un'app React Native senza Expo (0.78 o successiva, con la New Architecture):",
          },
          { code: "installReactNative" },
          { h2: "2. Avvolgi l'app nel provider" },
          { code: "reactNativeProvider" },
          {
            list: [
              "`skin`: `surface`, `linen`, `studio`, `paper`, `minimalist` o `neumorphism`, importata da `@surface-one/react-native/skins`. Ogni skin è un modulo a sé, quindi l'app include nel bundle solo le skin che usa.",
              "`colorMode`: `light`, `dark` o `system` (il valore predefinito, che segue il dispositivo).",
              "`accent`: `blue`, `teal`, `green`, `orange` o `pink`; omettilo per usare l'accento proprio della skin.",
              "`tokens` sovrascrive singoli valori e `messages` traduce i testi integrati.",
            ],
          },
          {
            p: "Il provider è facoltativo: senza di esso i componenti vengono resi con Minimalist, in modalità chiara e in inglese.",
          },
          { h2: "Token nelle tue viste" },
          {
            p: "Ogni token mantiene il suo nome CSS in camelCase (`--surface-raised` → `surfaceRaised`, `--space-4` → `space4`). I colori sono stringhe, le lunghezze sono numeri in dp e le ombre sono stringhe `boxShadow`:",
          },
          { code: "reactNativeTokens" },
          { h2: "Font" },
          {
            p: "Per impostazione predefinita i componenti usano il font della piattaforma. Per usare le famiglie della skin, caricale prima e poi imposta `fonts`:",
          },
          { code: "reactNativeFonts" },
          { h2: "Cosa cambia rispetto al web" },
          {
            list: [
              "`onPress` sostituisce `onClick`, e `style` (unito per ultimo) sostituisce `className`.",
              "Gli stati di pressione sostituiscono quelli di hover. L'anello di focus compare con il focus da tastiera.",
              "Dialog e sheet sono modali native: toccare lo sfondo o premere il tasto Indietro di Android li chiude.",
              "Il testo eredita dal suo componente: una stringa dentro un pulsante o un badge diventa la sua etichetta, e `SoneText` e `SoneIcon` prendono il colore e la dimensione circostanti.",
              "L'impostazione del dispositivo per ridurre il movimento ferma spinner, skeleton e transizioni.",
            ],
          },
          {
            note: "Sono coperti moduli, overlay e componenti di visualizzazione e di dati. Le famiglie solo web (sidebar, menu, tooltip, tabelle, markdown, flow, la chat AI e l'editor) no. Per i blocchi `mermaid` c'è `SoneMermaidDiagram`.",
          },
        ],
      },
      theming: {
        title: "Temi",
        description:
          "Cambia skin, modalità colore e colore d'accento con tre attributi e sovrascrivi qualsiasi token.",
        blocks: [
          { p: "Tre attributi su `<html>` controllano l'intero sistema:" },
          {
            list: [
              "`data-skin`: `surface`, `linen`, `studio`, `paper`, `minimalist` o `neumorphism`.",
              "`data-theme`: `light`, `dark` o `system` (anche senza attributo si segue il sistema).",
              "`data-accent`: `blue`, `teal`, `green`, `orange` o `pink`; senza attributo si usa l'accento proprio della skin.",
            ],
          },
          { code: "themeAttributes" },
          { h2: "Evita il lampeggiamento del tema sbagliato" },
          {
            p: "Imposta gli attributi prima del primo rendering con un piccolo script inline in `index.html`:",
          },
          { code: "themeScript" },
          { h2: "Sovrascrivi i token" },
          {
            p: "Ogni scelta visiva è una proprietà personalizzata. Ridichiarala con lo stesso selettore per cambiarla ovunque:",
          },
          { code: "overrideTokens" },
          {
            p: "Consulta tutti i token, dal vivo, nella pagina [Tema](/theme).",
          },
        ],
      },
      utilities: {
        title: "Utility",
        description:
          "Classi di supporto globali per layout e testo incluse nel foglio di stile dei componenti.",
        blocks: [
          {
            p: "`@surface-one/angular/styles.css` (e `@surface-one/vue/styles.css`, `@surface-one/react/styles.css`) includono alcune classi di supporto globali, così un'app non riscrive gli stessi contenitori flex e stili di testo in ogni componente. Ogni valore è un token.",
          },
          { h2: "Layout" },
          {
            list: [
              "`.stack` — una colonna flex; spaziatura `--space-3`.",
              "`.cluster` — una riga di chip o pulsanti che va a capo, centrata in verticale; spaziatura `--space-2`.",
              "`.row` — una riga centrata che non va a capo; `.row-between` allontana le sue estremità. Spaziatura `--space-2`.",
              '`data-gap="1"` … `"8"` su una qualsiasi di esse sceglie il passo `--space-1` … `--space-8`.',
            ],
          },
          { code: "layoutUtilities" },
          { h2: "Testo" },
          {
            list: [
              "`.text-hint` — una riga secondaria sotto un controllo o uno stato vuoto: colore secondario, `sm`, interlinea normale, nessun margine.",
              "`.text-caption` — testo piccolo: colore attenuato, `xs`.",
              "`.truncate` — una riga troncata con i puntini di sospensione; `min-width: 0` le permette di restringersi in una traccia flex o grid.",
              "`.list-reset` — un `<ul>` / `<ol>` senza punti elenco, margine o padding.",
              "Ci sono anche `.text-secondary`, `.text-muted`, `.text-success`, `.text-danger`, `.section-label` e `.sr-only`.",
            ],
          },
          { code: "textUtilities" },
          {
            note: "Sono normali nomi di classe. Se la tua app usa già `.row` o `.stack` per altro, la regola globale si applica anche lì: rinomina la tua classe o tieni conto delle proprietà che imposta.",
          },
          { h2: "Regole di stile" },
          {
            p: "`@surface-one/stylelint-config` trasforma la regola «solo token» in un lint. Usa solo le regole native di stylelint, legge i file `.css`, `.scss` e i blocchi `<style>` dei file `.vue`, e ogni messaggio indica il token da usare:",
          },
          {
            list: [
              "Niente colori grezzi: niente hex, colori con nome o `rgb()` / `hsl()` / `oklch()`. Usa un token del tema come `var(--text-primary)`, oppure `color-mix()` sui token per una tinta; `transparent` e `currentColor` restano ammessi.",
              "Niente `px` grezzi in `gap`, `padding`, `margin`, `border-radius`, `box-shadow`, `font-size` o `letter-spacing`: usa `--space-*`, `--radius-*`, `--shadow-*`, `--font-size-*` e `--tracking-*`. `0` va bene, e le dimensioni strutturali (`width`, `height`, `min-*`, `max-*`, `inset`) restano in pixel.",
              "`z-index` usa la scala `--z-*` — `var(--z-raised)`, `var(--z-dropdown)`, `var(--z-modal)` … — o un passo da un gradino, `calc(var(--z-raised) + 1)`.",
              "La linea sottile è `var(--border-width-thin) solid`, mai `1px solid`.",
              "`backdrop-filter` è solo il velo della skin: `blur(var(--scrim-blur))`.",
              "Le durate vengono da `--transition`, `--transition-fast` e dai passi `--duration-*`, mai da `ms` o `s` grezzi.",
            ],
          },
          { code: "stylelintInstall" },
          { code: "stylelintConfig" },
          {
            p: "Escludi solo i file che definiscono i tuoi token. Quando un valore grezzo è davvero strutturale, silenzia quella sola riga e spiega il motivo: anche una disattivazione senza motivo, o che non silenzia nulla, è un errore:",
          },
          { code: "stylelintDisable" },
        ],
      },
      fonts: {
        title: "Font",
        description:
          "Font variabili self-hosted con i sottoinsiemi latin e latin-ext.",
        blocks: [
          {
            p: "`@surface-one/tokens` include tutti i font a cui fa riferimento (Inter, Geist, Geist Mono, Figtree, DM Sans, JetBrains Mono, Schibsted Grotesk e Source Serif 4) come font variabili WOFF2 self-hosted. Nulla viene caricato da una CDN.",
          },
          { h2: "latin-ext è obbligatorio" },
          {
            p: "Ogni famiglia comprende due file: **latin** e **latin-ext**. Il solo sottoinsieme latin non contiene ą, ć, ę, ł, ń, ś, ź, ż (né ő, ř, ș…), quindi il browser disegnerebbe quei glifi con un font di sistema a metà parola. Grazie alla suddivisione per `unicode-range`, una pagina scarica il file latin-ext solo quando visualizza uno di quei caratteri.",
          },
          { code: "fontFace" },
          {
            p: "Il testo in cinese e giapponese ricade sul font CJK della piattaforma tramite ciascuno stack di font.",
          },
          { h2: "Aggiungere un font" },
          {
            p: "Una nuova famiglia viene accettata solo con entrambi i sottoinsiemi. Aggiungi i due file WOFF2 in `packages/tokens/fonts/` e una coppia di regole `@font-face` in `fonts.css`.",
          },
        ],
      },
      accessibility: {
        title: "Accessibilità",
        description:
          "Come SurfaceOne soddisfa le WCAG 2.2 AA e di cosa resta responsabile la tua app.",
        blocks: [
          {
            p: "SurfaceOne punta al **livello AA delle WCAG 2.2**. I componenti seguono le WAI-ARIA Authoring Practices e questo sito di documentazione viene testato con axe-core su ogni pagina, in modalità chiara e scura.",
          },
          { h2: "Cosa fanno i componenti" },
          {
            list: [
              'Usano prima gli elementi nativi (`<button>`, `<select>`, `<input type="checkbox">`), così il supporto per tastiera e screen reader è garantito senza sforzo.',
              'Implementano i pattern ARIA: disclosure (`aria-expanded`, `aria-controls`), gruppi radio con un solo punto di tabulazione e tasti freccia, menu, dialoghi che intrappolano e ripristinano il focus, `role="progressbar"` con valori.',
              "Mostrano un anello di focus visibile su ogni parte interattiva (`--focus-ring`).",
              "Rispettano `prefers-reduced-motion` e mantengono un contrasto del testo di almeno 4,5:1 in ogni skin.",
            ],
          },
          { h2: "Di cosa è responsabile la tua app" },
          {
            list: [
              "Assegna un `aria-label` a ogni pulsante con sola icona.",
              "Etichetta ogni controllo di modulo: usa `soneFieldLabel` o un `<label for>`.",
              "Imposta `<html lang>` e un titolo del documento significativo per ogni route.",
              "Annuncia i risultati asincroni rilevanti, ad esempio con il toaster o una live region.",
            ],
          },
        ],
      },
      "design-rules": {
        title: "Regole di design",
        description:
          "Com'è una buona schermata fatta con SurfaceOne: le regole che segue IndexOne, per ogni app.",
        blocks: [
          {
            p: "Token e componenti danno a ogni app gli stessi pezzi. Queste regole dicono come metterli insieme, perché una schermata di qualsiasi app MonoOne si legga allo stesso modo. Vengono da IndexOne, e lo skin Surface è fatto per renderle facili da seguire.",
          },
          { h2: "Cosa deve fare ogni schermata" },
          {
            list: [
              "**Una domanda.** Scrivi la domanda della schermata in una frase prima di costruirla. La cosa più grande sulla schermata risponde.",
              "**Prima i dati.** Il primo oggetto reale (una riga, una nota, una risposta) inizia nel 30% superiore di una finestra 1440×900. Ricerca, filtri, schede e titoli condividono quello spazio, e un controllo che ora non serve va in un menu.",
              "**Il compito principale è a un clic.** Dagli un nome e rendilo l'unico pulsante pieno della schermata.",
              "**Parole vere.** Usa le parole che una persona usa al lavoro. Lo stato interno non arriva mai sullo schermo.",
              "**Stati veri.** Ogni schermata ha i suoi stati vuoto, di caricamento, di errore e senza permessi. Un controllo disattivato resta leggibile e dice perché è disattivato.",
            ],
          },
          { h2: "Schemi da evitare" },
          {
            list: [
              "**Etichette maiuscole spaziate su ogni sezione.** Usa la maiuscola iniziale, 12–14 px, in grigio. Al massimo un'etichetta maiuscola per schermata.",
              "**Parole da ingegneri** come «Synced to sequence 12». Di' cosa ottiene la persona: «Aggiornato».",
              "**Un'azienda di esempio come placeholder.** Un'etichetta sopra il campo; il placeholder mostra solo il formato.",
              "**Una fila di pulsanti contornati uguali con uno distruttivo in mezzo.** Un'azione principale, il resto più discreto. L'azione distruttiva va in fondo, da sola, e dice la sua conseguenza.",
              "**Una pillola di stato accanto a un pulsante di altezza diversa.** Una riga con un'unica altezza: stato a sinistra, azione a destra.",
              "**Una scheda dentro una scheda dentro un dialogo.** Una sezione è un titolo e un pannello. Nessun pannello dentro un pannello.",
              "**Un'icona in un quadrato colorato o una pillola satura.** Un'icona grigia da 16 px o nessuna; le pillole usano una tinta pallida con testo scuro della stessa tonalità.",
              "**Lo stesso stato su ogni riga.** Mostra uno stato solo quando è diverso dal normale o richiede un'azione.",
              "**Monospazio per date e durate.** Usa il carattere del testo con cifre tabulari. Il monospazio è solo per ID, chiavi e codice.",
              "**Un nome tagliato per far posto ai dettagli.** Vince il nome; i dettagli vanno in un tooltip o su una seconda riga.",
              "**Icone colorate per tipo di oggetto.** Un solo set di icone grigie. Il colore segna solo uno stato o qualcosa che richiede un'azione.",
              "**Interfaccia prima dei dati.** Vedi «Prima i dati».",
              "**Un anello d'accento pesante a riposo.** Un anello di focus forte solo per la tastiera; un campo a riposo resta quieto.",
              "**Lineette lunghe nelle etichette.** Etichette brevi: «I tuoi motori», non «Avanzate — i tuoi motori cloud».",
            ],
          },
          { h2: "Impostazioni" },
          {
            list: [
              "Una vista copre un'area e il suo nome è il titolo.",
              "Ogni sezione è un titolo, una riga di descrizione e un pannello di righe separate da linee sottili.",
              "Un solo modello di salvataggio per vista: ogni controllo si salva da sé, oppure un Salva per pannello. Mai entrambi.",
              "Mostra cosa produce un'impostazione, per esempio dove va il testo o quale motore risponde.",
              "Nascondi le opzioni che qui non valgono.",
            ],
          },
          { h2: "Testo, colore e superfici" },
          {
            list: [
              "I titoli sono di 18–24 px. Niente sotto gli 11 px.",
              "Il colore va su dati, stato e l'unica azione principale, non sull'interfaccia.",
              "Ogni superficie ha un bordo o un'ombra, mai entrambi. Solo ciò che fluttua ha un'ombra.",
              "Niente sfumature, vetro o bagliori su sfondi, pulsanti, schede o testo. L'unica eccezione è lo sfondo dipinto dietro il vetro della finestra, e il contenuto non ci poggia mai sopra.",
              "Tabelle ed elenchi usano linee e allineamento: niente righe zebrate né fasce d'intestazione, numeri allineati a destra.",
              "I dati di esempio sembrano veri e tornano. Niente Acme, Lorem ipsum o Mario Rossi.",
            ],
          },
          { h2: "Prima di mostrare una schermata" },
          {
            p: "Rispondi per iscritto guardando le schermate a 1440 e 1024 px:",
          },
          {
            list: [
              "La cosa più grande risponde alla domanda della schermata e si legge per prima?",
              "Ogni blocco condivide i bordi sinistro e destro? C'è una fascia morta o una scheda stirata?",
              "Il colore è solo su dati, stato e azione principale?",
              "Ci sono parole interne o da ingegneri?",
              "Compare su questa schermata uno degli schemi da evitare?",
            ],
          },
          {
            p: "Correggi i tre peggiori e guarda di nuovo, al massimo tre giri.",
          },
          { h2: "Prodotti di riferimento" },
          {
            p: "Confronta una schermata con il prodotto indicato per il suo tipo di lavoro. Prendi come ordinano, pesano e spaziano le cose; non copiarne il marchio. Token e componenti li fornisce sempre SurfaceOne.",
          },
          {
            list: [
              "**Linear** — elenchi, righe, stati, impostazioni, un'interfaccia quieta.",
              "**ClickUp** — gerarchia di spazi di lavoro, passare tra viste degli stessi elementi.",
              "**Claude Desktop** — una conversazione: thread, compositore, fonti, elenco delle conversazioni.",
              "**Codex desktop** — passi di lavoro visibili, attività lunghe, elenco delle conversazioni.",
            ],
          },
          {
            note: "Queste regole adattano le regole per schermate di Taste Skill (MIT, `github.com/Leonxlnx/taste-skill`). I valori dietro di esse — un solo raggio di 12 px, righe quiete, una sola azione piena — sono i predefiniti dello skin Surface; vedi [Tema](/theme).",
          },
        ],
      },
      i18n: {
        title: "Internazionalizzazione",
        description:
          "Traduci i testi integrati e supporta ogni sistema di scrittura.",
        blocks: [
          {
            p: "I componenti contengono pochissimo testo proprio e ogni testo integrato («Chiudi», «Mostra altro», «Download in corso…») è contrassegnato con `$localize`. Traducili con il flusso di lavoro i18n standard di Angular:",
          },
          { code: "extractI18n" },
          {
            p: "I plurali usano messaggi ICU e seguono le regole di pluralizzazione della locale attiva. Date e durate sono formattate con `Intl`.",
          },
          { h2: "Lingue di questo sito" },
          {
            p: "Questa documentazione è disponibile in English, Polski, Español, Italiano, Français, Português, Deutsch, 简体中文 e 日本語, le stesse lingue del sito web di IndexOne.",
          },
        ],
      },
      mcp: {
        title: "Server MCP",
        description:
          "Offri a Claude Code, Codex, GitHub Copilot, Cursor e Windsurf l'accesso diretto a documentazione, API e token di SurfaceOne.",
        blocks: [
          {
            p: "`@surface-one/angular-mcp` è un server Model Context Protocol. Il tuo assistente IA gli chiede l'API esatta di un componente, un esempio funzionante, il codice sorgente e gli stili, le guide, i template delle schermate e le variabili del tema, invece di tirare a indovinare. Tutto è incluso nel pacchetto: funziona offline e corrisponde sempre alla tua versione.",
          },
          { h2: "Claude Code" },
          { code: "mcpClaude" },
          { h2: "Codex" },
          { code: "mcpCodex" },
          { p: "Oppure aggiungilo a `~/.codex/config.toml`:" },
          { code: "mcpCodexToml" },
          { h2: "VS Code con GitHub Copilot" },
          { p: "Aggiungi `.vscode/mcp.json` al tuo progetto:" },
          { code: "mcpVsCode" },
          { h2: "Cursor, Windsurf e Claude Desktop" },
          { code: "mcpJson" },
          { h2: "Strumenti" },
          {
            list: [
              "`list_components`: ogni famiglia di componenti con il relativo entry point e i selettori.",
              "`get_component_docs`: descrizione, import, un esempio funzionante e l'API completa. Accetta nomi, slug, classi o selettori come `soneBtn`.",
              "`get_component_source_code` e `get_component_source_styles`: l'implementazione.",
              "`get_docs`: pagine delle guide e note di rilascio.",
              "`get_theme_variables`: i valori dei token per ogni skin in modalità chiara e scura.",
              "`list_templates` e `get_template`: schermate complete da cui partire.",
            ],
          },
          { h2: "Prova a chiedere" },
          {
            list: [
              "«Crea una pagina di impostazioni con SurfaceOne: uno switch, un menu di selezione e un pulsante di salvataggio.»",
              "«Mostrami l'API del dialog di SurfaceOne.»",
              "«Quali token usa la skin Paper in modalità scura?»",
            ],
          },
          {
            note: "Abbina il server alle [skill per agenti](/guide/skills): le skill spiegano al tuo assistente come lavorare con SurfaceOne, il server gli fornisce i dati.",
          },
        ],
      },
      skills: {
        title: "Skill per agenti",
        description:
          "Installa le skill di SurfaceOne per Claude Code, OpenAI Codex e GitHub Copilot con un solo comando.",
        blocks: [
          {
            p: "Le skill per agenti sono cartelle con un `SKILL.md` che un assistente carica quando un'attività ne ha bisogno. Claude Code, Codex e GitHub Copilot condividono lo stesso formato, quindi un solo pacchetto li serve tutti e tre.",
          },
          {
            list: [
              "`surface-one-angular`: crea schermate con i componenti (configurazione, entry point, selettori `sone-`, token, overlay e moduli), con il catalogo completo dei componenti.",
              "`surface-one-theming`: skin, modalità chiara, scura e di sistema, colori d'accento, override dei token e font latin-ext.",
              "`surface-one-a11y-review`: una checklist WCAG 2.2 AA per le schermate di SurfaceOne.",
            ],
          },
          { h2: "Installazione" },
          { code: "skillsAdd" },
          { h2: "Dove vengono installate" },
          {
            list: [
              "**Claude Code**: `.claude/skills/` (globalmente `~/.claude/skills/`).",
              "**Codex**: `.agents/skills/` (globalmente `~/.agents/skills/`).",
              "**GitHub Copilot**: `.agents/skills/` (globalmente `~/.copilot/skills/`).",
            ],
          },
          {
            p: "Dopo l'aggiornamento di SurfaceOne, esegui di nuovo il comando con `--force` per aggiornare le skill.",
          },
          {
            note: "Aggiungi anche il [server MCP](/guide/mcp): le skill ne usano gli strumenti quando è disponibile.",
          },
        ],
      },
      contributing: {
        title: "Come contribuire",
        description: "Branch, Conventional Commits, pull request e code owner.",
        blocks: [
          { p: "SurfaceOne segue le stesse regole di IndexOne." },
          { h2: "Branch e commit" },
          {
            list: [
              "I nomi dei branch seguono il formato `<type>/<kebab-slug>`, ad esempio `feat/sone-calendar`.",
              "Le intestazioni dei commit e i titoli delle PR seguono Conventional Commits: `<type>(<scope>): <subject>`, al massimo 100 caratteri, con l'oggetto in minuscolo.",
              "Nessuna attribuzione di alcun tipo: niente trailer di co-autore IA né piè di pagina «generated with».",
            ],
          },
          { code: "commit" },
          { h2: "Pull request" },
          {
            p: "Il corpo della PR è il template del repository: una breve riga per ogni modifica reale, in inglese semplice. Ogni PR richiede l'approvazione di un code owner.",
          },
          { h2: "Aggiungere un componente" },
          {
            list: [
              "Crea `packages/angular/<name>/` con il componente, `index.ts` e `ng-package.json`.",
              "Usa il prefisso di selettore `sone-`, OnPush, input basati sui signal e solo token.",
              "Aggiungi `<name>.stories.ts` e registra il componente nel catalogo della documentazione con una demo.",
            ],
          },
        ],
      },
    },
  },
  theme: {
    title: "Tema",
    description:
      "Design token, skin, modalità colore e colori d'accento di SurfaceOne, dal vivo.",
    lead: "Ogni valore di questa pagina viene letto dai token attivi. Modifica i controlli e l'intero sito si adegua.",
    controls: "Controlli del tema",
    skin: "Skin",
    mode: "Modalità",
    accent: "Accento",
    accentDefault: "Predefinito della skin",
    skins: {
      studio: "Studio",
      paper: "Paper",
      minimalist: "Minimalist",
      neumorphism: "Neumorphism",
      surface: "Surface",
      linen: "Linen",
    },
    accents: {
      blue: "Blu",
      teal: "Verde acqua",
      green: "Verde",
      orange: "Arancione",
      pink: "Rosa",
    },
    sections: {
      colors: "Ruoli dei colori",
      colorsLead:
        "Colori semantici. I componenti usano questi nomi, mai una tonalità della palette.",
      chart: "Colori dei grafici",
      chartLead:
        "Otto colori categoriali per serie, corsie e tipi di nodo, una scala sequenziale in cinque passi e la coppia positivo / negativo. Ognuno mantiene almeno 3:1 sulle superfici della card e della pagina in ogni skin e modalità.",
      palette: "Palette d'accento",
      typography: "Tipografia",
      typographyLead: "La scala tipografica condivisa da tutte le skin.",
      radius: "Raggio",
      spacing: "Spaziatura",
      shadows: "Ombre",
      tokens: "Tutti i token",
      tokensLead:
        "I file dei token di @surface-one/tokens e le proprietà personalizzate dichiarate da ciascuno.",
    },
    sample:
      "Quel vituperabile xenofobo zelante assaggia il whisky ed esclama: alleluja! — Zażółć gęślą jaźń",
    reset: "Ripristina",
  },
  templates: {
    title: "Modelli",
    description:
      "Schermate pronte all'uso composte con i componenti di SurfaceOne: dashboard, chat IA, impostazioni, note di riunione, accesso e registrazione, un modulo con validazione, messaggi, uno spazio di lavoro con due barre laterali, un editor markdown, media, finanze, un CRM, un negozio online, una bacheca dello sprint, un editor di workflow, una documentazione, un changelog e una landing page.",
    lead: "Schermate complete realizzate solo con il pacchetto. Copiale come punto di partenza.",
    view: "Visualizza modello",
    back: "Tutti i modelli",
    vueMissing: "Questo modello non ha ancora una versione Vue.",
    reactMissing: "Questo modello non ha ancora una versione React.",
    viewport: "Dimensione schermo",
    devices: {
      desktop: "Desktop",
      tablet: "Tablet",
      phone: "Telefono",
    },
    items: {
      dashboard: {
        title: "Dashboard",
        description:
          "Una struttura di app con barra laterale, intestazione di pagina, schede statistiche e una tabella di dati.",
      },
      chat: {
        title: "Chat IA",
        description:
          "Un thread con l'assistente, con messaggi, indicatori, suggerimenti e un compositore.",
      },
      settings: {
        title: "Impostazioni",
        description:
          "Preferenze raggruppate con campi, interruttori, schede di scelta e un segreto.",
      },
      notes: {
        title: "Note di riunione",
        description:
          "Una registrazione con lettore audio, trascrizione e note visualizzate.",
      },
      login: {
        title: "Accesso",
        description:
          "Una scheda di accesso con pulsanti Google, Apple e GitHub, modulo email e password, validazione e opzione per restare collegati.",
      },
      signup: {
        title: "Registrazione",
        description:
          "Una registrazione a schermo diviso con SSO, indicatore di robustezza della password, regole in tempo reale e termini.",
      },
      form: {
        title: "Validazione dei moduli",
        description:
          "Un lungo modulo a sezioni con validazione reattiva, regole tra campi e un riepilogo degli errori con link a ogni campo.",
      },
      messages: {
        title: "Messaggi",
        description:
          "Una casella di messaggi diretti con elenco delle conversazioni ricercabile, fumetti, indicatore di scrittura e compositore.",
      },
      workspace: {
        title: "Due barre laterali",
        description:
          "Uno spazio di lavoro per le attività con una barra di navigazione comprimibile a sinistra e una barra dei dettagli a destra.",
      },
      editor: {
        title: "Editor markdown",
        description:
          "Un editor di documenti con elenco dei file, barra di formattazione, modalità scrittura, divisa e anteprima e salvataggio automatico.",
      },
      media: {
        title: "Media",
        description:
          "Uno studio di registrazione con comando di registrazione, libreria delle registrazioni, lettore audio, timeline dei capitoli e trascrizione dal vivo.",
      },
      finances: {
        title: "Finanze",
        description:
          "Una panoramica finanziaria con selettore del periodo, dati chiave, grafico dei flussi di cassa, spese per categoria, budget, conti e tabella delle transazioni.",
      },
      crm: {
        title: "CRM",
        description:
          "Un CRM di vendita con bacheca della pipeline delle trattative, vista elenco, statistiche della pipeline e pannello di dettaglio con registro delle attività.",
      },
      ecommerce: {
        title: "E-commerce",
        description:
          "Un negozio online con filtri per categoria, una griglia di prodotti con valutazioni e lista dei desideri, un'anteprima rapida del prodotto e un carrello con quantità, codice promozionale e riepilogo dell'ordine.",
      },
      board: {
        title: "Bacheca",
        description:
          "Una bacheca dello sprint in stile Jira con corsie, schede dei ticket con tipo, priorità, story point e assegnatario, filtri rapidi, trascinamento e un pannello di dettaglio.",
      },
      workflow: {
        title: "Workflow",
        description:
          "Un editor di automazioni: una tela di nodi con trigger, condizioni e azioni, un dock di disegno spostabile su qualsiasi bordo, una minimappa, un inspector e un'esecuzione di prova.",
      },
      documentation: {
        title: "Documentazione",
        description:
          "Una pagina di documentazione con navigazione raggruppata e ricerca, testo leggibile con un esempio di codice, un riquadro di avviso e un elenco di passaggi, link precedente / successivo e un indice «In questa pagina» che segue lo scorrimento.",
      },
      changelog: {
        title: "Changelog",
        description:
          "Le note di rilascio di un prodotto su un'unica linea temporale: versione e data accanto a ogni rilascio, un breve riepilogo ed elenchi Aggiunto / Migliorato / Corretto, un filtro per tipo, un pulsante di iscrizione e un elenco fisso delle versioni a sinistra per saltare direttamente a qualsiasi rilascio.",
      },
      landing: {
        title: "Landing page",
        description:
          "Una landing page di prodotto costruita con i blocchi di pagina: un’intestazione con menu mobile, un hero con una scheda di anteprima, una sezione funzionalità, piani tariffari e un piè di pagina con colonne di link.",
      },
    },
  },
  changelog: {
    title: "Registro delle modifiche",
    description:
      "Ogni versione di SurfaceOne, dalla più recente: nuovi componenti, correzioni e modifiche incompatibili, con la data di ogni versione.",
    eyebrow: "Registro delle modifiche",
    heading: "Novità di SurfaceOne",
    lead: "Ogni versione del design system, dalla più recente. Token, componenti Angular, server MCP e skill condividono un'unica versione.",
    npm: "Installa da npm",
    github: "Tutte le versioni su GitHub",
    latest: "Ultima",
    englishNote: "Le note di rilascio sono pubblicate in inglese.",
    versions: "Versioni",
    show: "Mostra modifiche",
    all: "Tutte",
    features: "Novità",
    fixes: "Correzioni",
    docs: "Documentazione",
    breaking: "Modifiche incompatibili",
    empty: "Nessun rilascio con questo tipo di modifica.",
  },
  notFound: {
    title: "Pagina non trovata",
    description: "La pagina che stai cercando non esiste.",
    back: "Torna alla home",
  },
};
