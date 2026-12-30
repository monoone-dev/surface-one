---
title: "Markdown & Editor"
description: "Visualizza markdown in stile GitHub come testo e modificalo con barra degli strumenti, anteprima dal vivo e vista divisa. I blocchi Mermaid possono essere disegnati come diagrammi."
category: editor
order: 107
---

## Utilizzo

::component-demo{name="markdown"}
::

## Codice, riquadri ed evidenziazioni

Un blocco di codice è colorato in base al linguaggio scritto dopo il delimitatore (` ```ts `, ` ```python `, ` ```sql `…). L'evidenziatore (highlight.js) è incluso nel pacchetto e si carica la prima volta che una pagina mostra un blocco del genere; il codice in un linguaggio sconosciuto resta senza colori. Riquadri ed evidenziazioni usano la sintassi di GitHub e Obsidian:

```markdown
> [!note] Title
> Kinds: note, tip, important, warning, caution

==highlighted==
```

## Editor dal vivo

Con `live`, l'editor mostra il testo come verrà letto mentre scrivi. Richiede i pacchetti opzionali di CodeMirror. Per provarlo su un documento intero, apri il [modello di note](/templates/editor).

Passa il puntatore su un blocco per vederne la maniglia: trascinala per spostare il blocco, oppure fai clic per duplicarlo, eliminarlo o spostarlo di una posizione. `Alt+↑` e `Alt+↓` spostano il blocco in cui si trova il cursore. Digita `/` su una riga vuota per inserire un titolo, un elenco, una tabella o un blocco di codice. Per disattivare tutto, imposta `blockTools` su `false`.

- Titoli, punti elenco, caselle delle attività e citazioni restano disegnati quando arriva il cursore, quindi il testo non si sposta. Backspace all'inizio del testo toglie il marcatore e la freccia sinistra entra nel suo sorgente.
- Grassetto, link e altri segni in linea mostrano il sorgente solo sotto il cursore, mai durante una selezione.
- Fai clic su una cella di una tabella per modificarla sul posto. Tab va avanti e aggiunge una riga alla fine, Invio scende, Esc mostra il sorgente della tabella.
- ⌘/Ctrl + clic apre un link (solo `http`, `https` e `mailto`).

## Diagrammi

Un blocco di codice `mermaid` viene disegnato come diagramma quando l'app passa a SurfaceOne il suo Mermaid; altrimenti resta un blocco di codice. Installa `mermaid` 11.15.0 o successivo e aggiungi il loader una volta. Mermaid viene caricato solo quando nella pagina c'è un diagramma.

::framework-code

#angular
```ts
// npm install mermaid
import { provideSoneMermaid } from "@surface-one/angular/markdown";

bootstrapApplication(App, {
  providers: [provideSoneMermaid(() => import("mermaid"))],
});
```

#vue
```ts
// npm install mermaid
import { SurfaceOne } from "@surface-one/vue";

app.use(SurfaceOne, { mermaid: () => import("mermaid") });
// or, on its own: provideSoneMermaid(app, () => import("mermaid"))
```

#react
```tsx
// npm install mermaid
import { SurfaceOneProvider } from "@surface-one/react";

const loadMermaid = () => import("mermaid");

<SurfaceOneProvider mermaid={loadMermaid}>{children}</SurfaceOneProvider>;
```

#react-native
```tsx
// DiagramCanvas.tsx — an Expo DOM component
"use dom";
import mermaid from "mermaid";
import type { DOMProps } from "expo/dom";
import {
  SoneDiagramDomCanvas,
  type SoneDiagramCanvasProps,
} from "@surface-one/react-native/diagram-canvas";

export default function DiagramCanvas(
  props: SoneDiagramCanvasProps & { dom?: DOMProps },
) {
  return <SoneDiagramDomCanvas {...props} mermaid={async () => mermaid} />;
}

// In your markdown view, for a code block with the language "mermaid":
<SoneMermaidDiagram
  source={token.text}
  renderCanvas={(props) => (
    <DiagramCanvas {...props} dom={{ matchContents: true }} />
  )}
/>;
```

::

Vengono disegnati: diagrammi di flusso, di sequenza, di stato, entità-relazione e delle classi, mappe mentali e linee temporali. Gli altri tipi (come `gantt` e i grafici numerici), i contenuti non consentiti e i diagrammi con errori mostrano il sorgente con una breve nota.

Il sorgente è trattato come non attendibile: Mermaid gira in modalità `strict` senza HTML nelle etichette, le direttive e le istruzioni di stile vengono rimosse, tutto ciò che potrebbe scaricare un file è rifiutato e il disegno viene ripulito di nuovo prima di arrivare nella pagina. Nell'editor il diagramma resta codice modificabile ed è disegnato nell'anteprima.

React Native non ha `sone-markdown`: usa `SoneMermaidDiagram` per i blocchi `mermaid` della tua vista markdown. Mermaid ha bisogno di un DOM, quindi gli passi una tela: sul telefono un componente DOM di Expo attorno a `SoneDiagramDomCanvas` (installa `mermaid` e `dompurify`).
