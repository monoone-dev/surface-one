---
title: "Markdown & Editor"
description: "Visualizza markdown in stile GitHub come testo e modificalo con barra degli strumenti, anteprima dal vivo e vista divisa. I blocchi Mermaid possono essere disegnati come diagrammi."
category: editor
order: 107
---

## Utilizzo

::component-demo{name="markdown"}
::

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
