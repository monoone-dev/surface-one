---
title: "Introduction"
description: "Ce qu’est SurfaceOne, sur quoi il repose et comment les packages s’articulent."
order: 1
---

SurfaceOne est le design system d’IndexOne, extrait dans des packages utilisables par n’importe quelle application. Il s’appuie sur les conventions de **shadcn/ui**, portées vers Angular via l’anatomie de **spartan/ui**, et lit chaque valeur dans des design tokens.

## Packages

- `@surface-one/tokens` — du CSS indépendant du framework : tokens, les six habillages en clair et en sombre, accents et polices latin-ext.
- `@surface-one/angular` — les composants. Chaque famille de composants est son propre point d’entrée, par exemple `@surface-one/angular/button`.

`@surface-one/vue` apporte les mêmes composants à Vue 3 et Nuxt (avec le module `@surface-one/vue/nuxt`), et `@surface-one/react` à React 19 et Next.js. Tous partagent `@surface-one/tokens`, de sorte qu’un thème soit identique dans chaque framework.

`@surface-one/react-native` les apporte à iOS et Android, avec les mêmes tokens résolus pour React Native. Voir [React Native](/guide/react-native).

## Fondé sur spartan/ui, shadcn/ui et Nuxt UI

- **spartan/ui** (ng-spartan) — l’anatomie Angular : parties pilotées par des directives, noms des inputs et comportement.
- **shadcn/ui** — le cœur visuel : variantes, tailles et styles sur lesquels reposent nos habillages.
- **Nuxt UI** — la documentation : catégories de composants, templates, le serveur MCP et les skills d’agent.

## Principes

- **Uniquement des tokens.** Les composants consomment `var(--token)` ; un habillage redéclare des tokens et ne duplique jamais un composant.
- **Le natif d’abord.** Un bouton est un `<button>`, une liste déroulante est un `<select>`. ARIA comble les lacunes du HTML natif.
- **Signals et zoneless.** Composants standalone, OnPush, inputs, models et outputs à base de signals.
- **Des îlots opaques sur une seule vitre.** Le contenu repose toujours sur une surface opaque ; seul le cadre de l’application laisse voir le fond peint, et rien n’est flouté — une interface sobre avec un accent mesuré.

## Nommage

Chaque sélecteur d’élément commence par `sone-` (`<sone-dialog>`, `<sone-switch>`) et chaque directive d’attribut par `sone` (`button[soneBtn]`, `[soneCard]`). Les symboles TypeScript commencent par `Sone`.

::note
Envie d’explorer tous les états d’un composant ? Le [Storybook](/storybook/) les affiche un par un avec des contrôles en direct.
::
