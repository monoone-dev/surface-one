---
title: "Instalação"
description: "Adicione o SurfaceOne a uma aplicação Angular 22 em três passos."
order: 2
---

## 1. Instale os pacotes

```bash
npm install @surface-one/angular @surface-one/tokens
```

O entry point de markdown também precisa das suas peer dependencies opcionais (`marked`, `dompurify` e os pacotes `@codemirror/*`). Instale-as apenas se você importar `@surface-one/angular/markdown`. Adicione o `mermaid` apenas se quiser [diagramas](/components/markdown).

## 2. Carregue os estilos

Adicione os tokens e a folha de estilos dos componentes ao array `styles` do seu build target, com os tokens primeiro:

```json
"styles": [
  "@surface-one/tokens",
  "@surface-one/angular/styles.css",
  "src/styles.css"
]
```

Os estilos dos componentes são globais de propósito: a maioria das partes é projetada ou renderizada em portais, onde o encapsulamento emulado não alcança.

## 3. Ative a localização

Os componentes marcam suas strings embutidas (como “Close”) com `$localize`, então adicione o polyfill:

```bash
ng add @angular/localize
```

## Use um componente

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

Em seguida, escolha uma skin e um modo de cor na página [Tema](/theme).
