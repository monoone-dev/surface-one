---
title: "Markdown & Editor"
description: "Renderuje Markdown w stylu GitHub jako tekst i pozwala go edytować z paskiem narzędzi, podglądem na żywo i widokiem dzielonym. Bloki Mermaid mogą być rysowane jako diagramy."
category: editor
order: 107
---

## Użycie

::component-demo{name="markdown"}
::

## Diagramy

Blok kodu `mermaid` jest rysowany jako diagram, gdy aplikacja przekaże SurfaceOne bibliotekę Mermaid; bez tego pozostaje blokiem kodu. Zainstaluj `mermaid` 11.15.0 lub nowszy i dodaj loader raz. Mermaid ładuje się dopiero wtedy, gdy na stronie jest diagram.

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

Rysowane są: schematy blokowe, diagramy sekwencji, stanów, związków encji i klas, mapy myśli oraz osie czasu. Inne rodzaje (np. `gantt` i wykresy liczbowe), niedozwolona treść i diagramy z błędami pokazują źródło z krótką informacją.

Źródło traktowane jest jako niezaufane: Mermaid działa w trybie `strict` bez HTML w etykietach, dyrektywy i instrukcje stylów są usuwane, wszystko, co mogłoby pobrać plik, jest odrzucane, a rysunek jest ponownie czyszczony, zanim trafi na stronę. W edytorze diagram pozostaje edytowalnym kodem i jest rysowany w podglądzie.

React Native nie ma `sone-markdown`: dla bloków `mermaid` we własnym widoku Markdown użyj `SoneMermaidDiagram`. Mermaid potrzebuje DOM, więc przekazujesz mu płótno — na telefonie komponent DOM Expo wokół `SoneDiagramDomCanvas` (zainstaluj `mermaid` i `dompurify`).
