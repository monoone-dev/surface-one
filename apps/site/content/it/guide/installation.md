---
title: "Installazione"
description: "Aggiungi SurfaceOne a un'applicazione Angular 22 in tre passaggi."
order: 2
---

## 1. Installa i pacchetti

```bash
npm install @surface-one/angular @surface-one/tokens
```

L'entry point markdown richiede anche le sue peer dependency facoltative (`marked`, `dompurify` e i pacchetti `@codemirror/*`). Installale solo se importi `@surface-one/angular/markdown`. Aggiungi `mermaid` solo se vuoi i [diagrammi](/components/markdown).

## 2. Carica gli stili

Aggiungi i token e il foglio di stile dei componenti all'array `styles` del tuo target di build, prima i token:

```json
"styles": [
  "@surface-one/tokens",
  "@surface-one/angular/styles.css",
  "src/styles.css"
]
```

Gli stili dei componenti sono globali di proposito: la maggior parte delle parti viene proiettata o resa in un portale, dove l'incapsulamento emulato non arriva.

## 3. Abilita la localizzazione

I componenti contrassegnano i propri testi integrati (come «Chiudi») con `$localize`, quindi aggiungi il polyfill:

```bash
ng add @angular/localize
```

## Usa un componente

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

Poi scegli una skin e una modalità colore nella pagina [Tema](/theme).
