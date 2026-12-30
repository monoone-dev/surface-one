---
title: "Markdown & Editor"
description: "Affiche du markdown GitHub sous forme de texte mis en forme et permet de l’éditer avec barre d’outils, aperçu en direct et vue partagée. Les blocs Mermaid peuvent être dessinés en diagrammes."
category: editor
order: 107
---

## Utilisation

::component-demo{name="markdown"}
::

## Code, encadrés et surlignage

Un bloc de code est coloré selon le langage écrit après la clôture (` ```ts `, ` ```python `, ` ```sql `…). Le module de coloration (highlight.js) est fourni avec le paquet et se charge la première fois qu'une page affiche un tel bloc ; le code dans un langage inconnu reste sans couleur. Les encadrés et le surlignage suivent la syntaxe de GitHub et d'Obsidian :

```markdown
> [!note] Title
> Kinds: note, tip, important, warning, caution

==highlighted==
```

## Éditeur en direct

Avec `live`, l'éditeur montre le texte tel qu'il sera lu pendant la saisie. Il nécessite les paquets optionnels de CodeMirror. Pour l’essayer sur un document entier, ouvrez le [modèle de notes](/templates/editor).

Survolez un bloc pour afficher sa poignée : faites-la glisser pour déplacer le bloc, ou cliquez dessus pour le dupliquer, le supprimer ou le déplacer d’un cran. `Alt+↑` et `Alt+↓` déplacent le bloc où se trouve le curseur. Saisissez `/` sur une ligne vide pour insérer un titre, une liste, un tableau ou un bloc de code. Pour tout désactiver, mettez `blockTools` à `false`.

- Les titres, puces, cases de tâche et citations restent dessinés quand le curseur arrive : le texte ne bouge pas. Retour arrière au début du texte retire le marqueur, et la flèche gauche entre dans sa source.
- Le gras, les liens et les autres marques en ligne ne montrent leur source que sous le curseur, jamais pendant une sélection.
- Cliquez sur une cellule de tableau pour la modifier sur place. Tab avance et ajoute une ligne à la fin, Entrée descend, Échap affiche la source du tableau.
- ⌘/Ctrl + clic ouvre un lien (`http`, `https` et `mailto` uniquement).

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
