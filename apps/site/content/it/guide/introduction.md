---
title: "Introduzione"
description: "Che cos'è SurfaceOne, su cosa si basa e come si combinano i pacchetti."
order: 1
---

SurfaceOne è il design system alla base di IndexOne, estratto in pacchetti utilizzabili da qualsiasi app. Si basa sulle convenzioni di **shadcn/ui**, portate in Angular tramite l'anatomia di **spartan/ui**, e legge ogni valore dai design token.

## Pacchetti

- `@surface-one/tokens`: CSS indipendente dal framework con i token, le sei skin in chiaro e scuro, i colori d'accento e i font latin-ext.
- `@surface-one/angular`: i componenti. Ogni famiglia di componenti ha un proprio entry point, come `@surface-one/angular/button`.

`@surface-one/vue` porta gli stessi componenti in Vue 3 e Nuxt (con il modulo `@surface-one/vue/nuxt`), e `@surface-one/react` in React 19 e Next.js. Tutti condividono `@surface-one/tokens`, così un tema ha lo stesso aspetto in ogni framework.

`@surface-one/react-native` li porta su iOS e Android, con gli stessi token risolti per React Native. Vedi [React Native](/guide/react-native).

## Basato su spartan/ui, shadcn/ui e Nuxt UI

- **spartan/ui** (ng-spartan): l'anatomia Angular, ovvero parti basate su direttive, nomi degli input e comportamento.
- **shadcn/ui**: il nucleo visivo, ovvero varianti, dimensioni e gli stili su cui si basano le nostre skin.
- **Nuxt UI**: la documentazione, ovvero categorie di componenti, template, il server MCP e le skill per agenti.

## Principi

- **Solo token.** I componenti usano `var(--token)`; una skin ridichiara i token e non crea mai un fork di un componente.
- **Prima il nativo.** Un pulsante è un `<button>`, un menu di selezione è un `<select>`. ARIA colma le lacune lasciate dall'HTML nativo.
- **Signal e zoneless.** Componenti standalone, OnPush, input, model e output basati sui signal.
- **Isole opache su un'unica lastra di vetro.** Il contenuto sta sempre su una superficie opaca; solo la cornice dell'app lascia vedere lo sfondo dipinto e nulla è sfocato: un'interfaccia pacata con un accento discreto.

## Convenzioni di denominazione

Ogni selettore di elemento inizia con `sone-` (`<sone-dialog>`, `<sone-switch>`) e ogni direttiva di attributo con `sone` (`button[soneBtn]`, `[soneCard]`). I simboli TypeScript iniziano con `Sone`.

::note
Vuoi esplorare ogni stato di un componente? [Storybook](/storybook/) li mostra uno per uno con controlli dal vivo.
::
