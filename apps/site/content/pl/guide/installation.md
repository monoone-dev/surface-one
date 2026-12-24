---
title: "Instalacja"
description: "Dodaj SurfaceOne do aplikacji Angular 22 w trzech krokach."
order: 2
---

## 1. Zainstaluj pakiety

```bash
npm install @surface-one/angular @surface-one/tokens
```

Punkt wejścia markdown wymaga też opcjonalnych zależności równorzędnych (`marked`, `dompurify` i pakietów `@codemirror/*`). Zainstaluj je tylko wtedy, gdy importujesz `@surface-one/angular/markdown`. Dodaj `mermaid` tylko wtedy, gdy chcesz mieć [diagramy](/components/markdown).

## 2. Załaduj style

Dodaj tokeny i arkusz stylów komponentów do tablicy `styles` w celu budowania — najpierw tokeny:

```json
"styles": [
  "@surface-one/tokens",
  "@surface-one/angular/styles.css",
  "src/styles.css"
]
```

Style komponentów są celowo globalne: większość części jest projektowana lub przenoszona do portali, gdzie emulowana enkapsulacja nie sięga.

## 3. Włącz lokalizację

Komponenty oznaczają swoje wbudowane teksty (np. „Zamknij”) za pomocą `$localize`, więc dodaj polyfill:

```bash
ng add @angular/localize
```

## Użyj komponentu

```ts
import { Component } from "@angular/core";
import { SoneButtonDirective } from "@surface-one/angular/button";
import { SoneSwitchComponent } from "@surface-one/angular/switch";

@Component({
  selector: "app-root",
  imports: [SoneButtonDirective, SoneSwitchComponent],
  template: `
    <sone-switch [(checked)]="enabled" ariaLabel="Notifications" />
    <button soneBtn variant="outline" type="button">Save</button>
  `,
})
export class App {
  enabled = true;
}
```

Następnie wybierz skórkę i tryb kolorów na stronie [Motyw](/theme).
