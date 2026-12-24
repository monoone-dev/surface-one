---
title: "Markdown & Editor"
description: "GitHub-Flavored Markdown als Fließtext rendern und mit Toolbar, Live-Vorschau und geteilter Ansicht bearbeiten. Mermaid-Blöcke können als Diagramme gezeichnet werden."
category: editor
order: 107
---

## Verwendung

::component-demo{name="markdown"}
::

## Diagramme

Ein `mermaid`-Codeblock wird als Diagramm gezeichnet, sobald die App SurfaceOne ihr Mermaid übergibt; ohne das bleibt er ein Codeblock. Installieren Sie `mermaid` 11.15.0 oder neuer und fügen Sie den Loader einmal hinzu. Mermaid wird erst geladen, wenn ein Diagramm auf der Seite steht.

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

Gezeichnet werden Flussdiagramme, Sequenz-, Zustands-, Entity-Relationship- und Klassendiagramme, Mindmaps und Zeitleisten. Andere Arten (etwa `gantt` und Zahlendiagramme), nicht erlaubte Inhalte und fehlerhafte Diagramme zeigen ihren Quelltext mit einem kurzen Hinweis.

Der Quelltext gilt als nicht vertrauenswürdig: Mermaid läuft im Modus `strict` ohne HTML in Beschriftungen, Direktiven und Stilanweisungen werden entfernt, alles, was eine Datei laden könnte, wird abgelehnt, und die Zeichnung wird erneut bereinigt, bevor sie auf die Seite gelangt. Im Editor bleibt ein Diagramm bearbeitbarer Code und wird in der Vorschau gezeichnet.

React Native hat kein `sone-markdown`: Verwenden Sie `SoneMermaidDiagram` für die `mermaid`-Blöcke Ihrer eigenen Markdown-Ansicht. Mermaid braucht ein DOM, daher übergeben Sie eine Zeichenfläche – auf dem Telefon eine Expo-DOM-Komponente um `SoneDiagramDomCanvas` (`mermaid` und `dompurify` installieren).
