---
title: "Markdown & Editor"
description: "Render GitHub-flavoured markdown as prose, and edit it with a toolbar, live preview and split view. Mermaid blocks can be drawn as diagrams."
category: editor
order: 107
---

## Usage

::component-demo{name="markdown"}
::

## Code, callouts and highlights

A code block is coloured by the language written after its fence (` ```ts `, ` ```python `, ` ```sql `…). The highlighter (highlight.js) comes with the package and is loaded the first time a page shows such a block; code in an unknown language stays plain. Callouts and highlights use the GitHub and Obsidian syntax:

```markdown
> [!note] Title
> Kinds: note, tip, important, warning, caution

==highlighted==
```

## Live editor

With `live`, the editor shows the text as it will read while you type. It needs the optional CodeMirror packages. To try it on a whole document, open the [notes template](/templates/editor).

Point at a block to get its handle: drag it to move the block, or click it to duplicate, delete or move it one step. `Alt+↑` and `Alt+↓` move the block with the caret. Type `/` on an empty line to insert a heading, list, table or code block. Turn all of this off with `blockTools` set to `false`.

- Headings, bullets, task boxes and quotes stay drawn when the caret arrives, so the text does not move. Backspace at the start of the text removes the marker, and the left arrow steps into its source.
- Bold, links and other inline marks show their source only under the caret, never while you select.
- Click a table cell to edit it in place. Tab moves on and adds a row at the end, Enter goes down, Escape shows the table's source.
- ⌘/Ctrl-click opens a link (`http`, `https` and `mailto` only).

## Diagrams

A `mermaid` code block is drawn as a diagram once the app hands SurfaceOne its Mermaid; without that it stays a code block. Install `mermaid` 11.15.0 or newer and add the loader once. Mermaid is loaded only when a diagram is on the page.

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

Drawn: flowcharts, sequence, state, entity relationship and class diagrams, mind maps and timelines. Other kinds (such as `gantt` and charts of numbers), content that is not allowed and diagrams with mistakes show their source with a short note.

The source is treated as untrusted: Mermaid runs in `strict` mode without HTML in labels, directives and styling statements are removed, anything that could fetch a file is refused and the drawing is cleaned again before it reaches the page. In the editor a diagram stays editable code and is drawn in the preview.

React Native has no `sone-markdown`: use `SoneMermaidDiagram` for the `mermaid` blocks of your own markdown view. Mermaid needs a DOM, so you pass it a canvas — on a phone an Expo DOM component around `SoneDiagramDomCanvas` (install `mermaid` and `dompurify`).
