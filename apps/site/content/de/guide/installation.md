---
title: "Installation"
description: "SurfaceOne in drei Schritten zu einer Angular-22-Anwendung hinzufügen."
order: 2
---

## 1. Pakete installieren

```bash
npm install @surface-one/angular @surface-one/tokens
```

Der Markdown-Entry-Point benötigt außerdem seine optionalen Peer-Abhängigkeiten (`marked`, `dompurify` und die `@codemirror/*`-Pakete). Installieren Sie diese nur, wenn Sie `@surface-one/angular/markdown` importieren. Fügen Sie `mermaid` nur hinzu, wenn Sie [Diagramme](/components/markdown) möchten.

## 2. Styles laden

Fügen Sie die Tokens und das Komponenten-Stylesheet dem `styles`-Array Ihres Build-Targets hinzu, Tokens zuerst:

```json
"styles": [
  "@surface-one/tokens",
  "@surface-one/angular/styles.css",
  "src/styles.css"
]
```

Komponenten-Styles sind absichtlich global: Die meisten Teile werden projiziert oder in Portale verschoben, wo emulierte Kapselung nicht greift.

## 3. Lokalisierung aktivieren

Komponenten kennzeichnen ihre eingebauten Texte (etwa „Schließen“) mit `$localize`, fügen Sie daher das Polyfill hinzu:

```bash
ng add @angular/localize
```

## Eine Komponente verwenden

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

Wählen Sie als Nächstes einen Skin und einen Farbmodus auf der Seite [Theme](/theme).
