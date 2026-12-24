---
title: "Markdown & Editor"
description: "Affiche du markdown GitHub sous forme de texte mis en forme et permet de l’éditer avec barre d’outils, aperçu en direct et vue partagée. Les blocs Mermaid peuvent être dessinés en diagrammes."
category: editor
order: 107
---

## Utilisation

::component-demo{name="markdown"}
::

## Diagrammes

Un bloc de code `mermaid` est dessiné en diagramme dès que l’application fournit son Mermaid à SurfaceOne ; sinon il reste un bloc de code. Installez `mermaid` 11.15.0 ou plus récent et ajoutez le chargeur une fois. Mermaid n’est chargé que lorsqu’un diagramme est sur la page.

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

Sont dessinés : organigrammes, diagrammes de séquence, d’états, entité-association et de classes, cartes mentales et frises chronologiques. Les autres types (comme `gantt` et les graphiques chiffrés), les contenus non autorisés et les diagrammes erronés affichent leur source avec une courte note.

La source est traitée comme non fiable : Mermaid s’exécute en mode `strict` sans HTML dans les libellés, les directives et les instructions de style sont supprimées, tout ce qui pourrait télécharger un fichier est refusé et le dessin est nettoyé à nouveau avant d’atteindre la page. Dans l’éditeur, un diagramme reste du code modifiable et il est dessiné dans l’aperçu.

React Native n’a pas de `sone-markdown` : utilisez `SoneMermaidDiagram` pour les blocs `mermaid` de votre propre vue markdown. Mermaid a besoin d’un DOM, vous lui passez donc une zone de dessin — sur téléphone, un composant DOM Expo autour de `SoneDiagramDomCanvas` (installez `mermaid` et `dompurify`).
