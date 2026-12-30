---
title: "Markdown & Editor"
description: "GitHub-Flavored Markdown als Fließtext rendern und mit Toolbar, Live-Vorschau und geteilter Ansicht bearbeiten. Mermaid-Blöcke können als Diagramme gezeichnet werden."
category: editor
order: 107
---

## Verwendung

::component-demo{name="markdown"}
::

## Code, Callouts und Hervorhebungen

Ein Codeblock wird nach der Sprache eingefärbt, die hinter dem Zaun steht (` ```ts `, ` ```python `, ` ```sql `…). Der Highlighter (highlight.js) gehört zum Paket und wird geladen, sobald eine Seite zum ersten Mal einen solchen Block zeigt; Code in einer unbekannten Sprache bleibt ungefärbt. Callouts und Hervorhebungen folgen der Syntax von GitHub und Obsidian:

```markdown
> [!note] Title
> Kinds: note, tip, important, warning, caution

==highlighted==
```

## Live-Editor

Mit `live` zeigt der Editor den Text schon beim Schreiben so, wie er später aussieht. Dafür sind die optionalen CodeMirror-Pakete nötig. Um ihn an einem ganzen Dokument auszuprobieren, öffnen Sie die [Notizvorlage](/templates/editor).

Zeigen Sie auf einen Block, um seinen Griff zu sehen: Ziehen Sie ihn, um den Block zu verschieben, oder klicken Sie darauf, um den Block zu duplizieren, zu löschen oder um eine Stelle zu verschieben. `Alt+↑` und `Alt+↓` verschieben den Block mit dem Cursor. Geben Sie `/` in einer leeren Zeile ein, um eine Überschrift, Liste, Tabelle oder einen Codeblock einzufügen. Mit `blockTools` auf `false` schalten Sie das alles aus.

- Überschriften, Aufzählungszeichen, Aufgabenkästchen und Zitate bleiben gezeichnet, wenn der Cursor sie erreicht, der Text verschiebt sich also nicht. Die Rücktaste am Textanfang entfernt die Markierung, die linke Pfeiltaste führt in ihren Quelltext.
- Fettschrift, Links und andere Inline-Auszeichnungen zeigen ihren Quelltext nur unter dem Cursor, nie beim Markieren.
- Klicken Sie in eine Tabellenzelle, um sie direkt zu bearbeiten. Tab geht weiter und fügt am Ende eine Zeile hinzu, Enter geht nach unten, Escape zeigt den Quelltext der Tabelle.
- ⌘/Strg-Klick öffnet einen Link (nur `http`, `https` und `mailto`).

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
