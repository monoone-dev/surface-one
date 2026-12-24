---
title: "Instalación"
description: "Añade SurfaceOne a una aplicación de Angular 22 en tres pasos."
order: 2
---

## 1. Instala los paquetes

```bash
npm install @surface-one/angular @surface-one/tokens
```

El punto de entrada de markdown también necesita sus dependencias peer opcionales (`marked`, `dompurify` y los paquetes `@codemirror/*`). Instálalas solo si importas `@surface-one/angular/markdown`. Añade `mermaid` solo si quieres [diagramas](/components/markdown).

## 2. Carga los estilos

Añade los tokens y la hoja de estilos de los componentes al array `styles` de tu target de compilación, primero los tokens:

```json
"styles": [
  "@surface-one/tokens",
  "@surface-one/angular/styles.css",
  "src/styles.css"
]
```

Los estilos de los componentes son globales a propósito: la mayoría de las partes se proyectan o se renderizan en portales, donde la encapsulación emulada no llega.

## 3. Activa la localización

Los componentes marcan sus textos integrados (como «Cerrar») con `$localize`, así que añade el polyfill:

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

A continuación, elige un skin y un modo de color en la página [Tema](/theme).
