---
title: "Markdown & Editor"
description: "Renderuje Markdown w stylu GitHub jako tekst i pozwala go edytować z paskiem narzędzi, podglądem na żywo i widokiem dzielonym. Bloki Mermaid mogą być rysowane jako diagramy."
category: editor
order: 107
---

## Użycie

::component-demo{name="markdown"}
::

## Kod, callouty i wyróżnienia

Blok kodu jest kolorowany według języka wpisanego po płotku (` ```ts `, ` ```python `, ` ```sql `…). Biblioteka kolorująca (highlight.js) jest częścią pakietu i ładuje się, gdy strona po raz pierwszy pokazuje taki blok; kod w nieznanym języku pozostaje bez kolorów. Callouty i wyróżnienia mają składnię znaną z GitHuba i Obsidiana:

```markdown
> [!note] Title
> Kinds: note, tip, important, warning, caution

==highlighted==
```

## Edytor na żywo

Z opcją `live` edytor już podczas pisania pokazuje tekst tak, jak będzie wyglądał. Wymaga opcjonalnych pakietów CodeMirror. Aby wypróbować go na całym dokumencie, otwórz [szablon notatnika](/templates/editor).

Najedź na blok, aby zobaczyć jego uchwyt: przeciągnij go, żeby przenieść blok, albo kliknij, żeby go zduplikować, usunąć lub przesunąć o jedno miejsce. `Alt+↑` i `Alt+↓` przenoszą blok z kursorem. Wpisz `/` w pustej linii, aby wstawić nagłówek, listę, tabelę lub blok kodu. Wszystko to wyłączysz, ustawiając `blockTools` na `false`.

- Nagłówki, punktory, pola zadań i cytaty pozostają narysowane, gdy pojawia się przy nich kursor, więc tekst się nie przesuwa. Backspace na początku tekstu usuwa znacznik, a strzałka w lewo wchodzi w jego źródło.
- Pogrubienia, linki i inne znaczniki w tekście pokazują źródło tylko pod kursorem, nigdy podczas zaznaczania.
- Kliknij komórkę tabeli, aby edytować ją na miejscu. Tab przechodzi dalej i na końcu dodaje wiersz, Enter schodzi niżej, a Escape pokazuje źródło tabeli.
- Kliknięcie z ⌘/Ctrl otwiera link (tylko `http`, `https` i `mailto`).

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
