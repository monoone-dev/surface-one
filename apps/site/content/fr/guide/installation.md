---
title: "Installation"
description: "Ajoutez SurfaceOne à une application Angular 22 en trois étapes."
order: 2
---

## 1. Installer les packages

```bash
npm install @surface-one/angular @surface-one/tokens
```

Le point d’entrée markdown nécessite aussi ses dépendances pair facultatives (`marked`, `dompurify` et les packages `@codemirror/*`). Installez-les uniquement si vous importez `@surface-one/angular/markdown`. Ajoutez `mermaid` seulement si vous voulez des [diagrammes](/components/markdown).

## 2. Charger les styles

Ajoutez les tokens et la feuille de style des composants au tableau `styles` de votre cible de build, les tokens en premier :

```json
"styles": [
  "@surface-one/tokens",
  "@surface-one/angular/styles.css",
  "src/styles.css"
]
```

Les styles des composants sont volontairement globaux : la plupart des parties sont projetées ou rendues dans un portail, là où l’encapsulation émulée ne peut pas les atteindre.

## 3. Activer la localisation

Les composants marquent leurs chaînes intégrées (comme « Close ») avec `$localize` ; ajoutez donc le polyfill :

```bash
ng add @angular/localize
```

## Utiliser un composant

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

Choisissez ensuite un habillage et un mode de couleur sur la page [Thème](/theme).
