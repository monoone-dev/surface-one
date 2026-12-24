---
title: "Einführung"
description: "Was SurfaceOne ist, worauf es aufbaut und wie die Pakete zusammenspielen."
order: 1
---

SurfaceOne ist das Designsystem hinter IndexOne, herausgelöst in Pakete, die jede App nutzen kann. Es basiert auf den Konventionen von **shadcn/ui**, wurde über die Anatomie von **spartan/ui** nach Angular portiert und liest jeden Wert aus Design-Tokens.

## Pakete

- `@surface-one/tokens` — Framework-unabhängiges CSS: Tokens, die sechs Skins in Hell und Dunkel, Akzente und latin-ext-Schriften.
- `@surface-one/angular` — die Komponenten. Jede Komponentenfamilie ist ein eigener Entry Point, etwa `@surface-one/angular/button`.

`@surface-one/vue` bringt dieselben Komponenten zu Vue 3 und Nuxt (mit dem Modul `@surface-one/vue/nuxt`), `@surface-one/react` zu React 19 und Next.js. Alle nutzen `@surface-one/tokens` gemeinsam, sodass ein Theme in jedem Framework identisch aussieht.

`@surface-one/react-native` bringt sie zu iOS und Android, mit denselben Tokens, aufgelöst für React Native. Siehe [React Native](/guide/react-native).

## Aufgebaut auf spartan/ui, shadcn/ui und Nuxt UI

- **spartan/ui** (ng-spartan) — die Angular-Anatomie: Direktiven-basierte Teile, Input-Namen und Verhalten.
- **shadcn/ui** — der visuelle Kern: Varianten, Größen und die Styles, auf denen unsere Skins aufbauen.
- **Nuxt UI** — die Dokumentation: Komponentenkategorien, Templates, der MCP-Server und Agent-Skills.

## Prinzipien

- **Nur Tokens.** Komponenten verwenden `var(--token)`; ein Skin deklariert Tokens neu und forkt nie eine Komponente.
- **Nativ zuerst.** Ein Button ist ein `<button>`, ein Select ist ein `<select>`. ARIA schließt die Lücken, die natives HTML lässt.
- **Signals und zoneless.** Standalone-Komponenten, OnPush, Signal-Inputs, Models und Outputs.
- **Deckende Inseln auf einer Glasscheibe.** Inhalte liegen immer auf einer deckenden Fläche; nur der App-Rahmen zeigt den gemalten Hintergrund, und nichts wird unscharf — ruhige Bedienelemente mit zurückhaltendem Akzent.

## Benennung

Jeder Element-Selektor beginnt mit `sone-` (`<sone-dialog>`, `<sone-switch>`) und jede Attributdirektive mit `sone` (`button[soneBtn]`, `[soneCard]`). TypeScript-Symbole beginnen mit `Sone`.

::note
Sie möchten jeden Zustand einer Komponente ausprobieren? Das [Storybook](/storybook/) rendert jeden einzelnen mit Live-Steuerelementen.
::
