---
title: "Introducción"
description: "Qué es SurfaceOne, en qué se basa y cómo encajan los paquetes."
order: 1
---

SurfaceOne es el sistema de diseño de IndexOne, extraído en paquetes que cualquier app puede usar. Se basa en las convenciones de **shadcn/ui**, adaptadas a Angular mediante la anatomía de **spartan/ui**, y lee cada valor de los tokens de diseño.

## Paquetes

- `@surface-one/tokens`: CSS independiente del framework con los tokens, los seis skins en claro y oscuro, los acentos y las fuentes latin-ext.
- `@surface-one/angular`: los componentes. Cada familia de componentes es su propio punto de entrada, como `@surface-one/angular/button`.

`@surface-one/vue` lleva los mismos componentes a Vue 3 y Nuxt (con el módulo `@surface-one/vue/nuxt`), y `@surface-one/react` a React 19 y Next.js. Todos comparten `@surface-one/tokens`, de modo que un tema se ve idéntico en todos los frameworks.

`@surface-one/react-native` los lleva a iOS y Android, con los mismos tokens resueltos para React Native. Consulta [React Native](/guide/react-native).

## Basado en spartan/ui, shadcn/ui y Nuxt UI

- **spartan/ui** (ng-spartan): la anatomía de Angular, es decir, partes basadas en directivas, nombres de inputs y comportamiento.
- **shadcn/ui**: el núcleo visual, es decir, variantes, tamaños y los estilos sobre los que se construyen nuestros skins.
- **Nuxt UI**: la documentación, es decir, categorías de componentes, plantillas, el servidor MCP y las skills para agentes.

## Principios

- **Solo tokens.** Los componentes consumen `var(--token)`; un skin redeclara tokens y nunca bifurca un componente.
- **Primero lo nativo.** Un botón es un `<button>` y un selector es un `<select>`. ARIA cubre lo que el HTML nativo no ofrece.
- **Signals y zoneless.** Componentes standalone, OnPush, inputs, models y outputs con signals.
- **Islas opacas sobre un único panel de cristal.** El contenido siempre está sobre una superficie opaca; solo el marco de la app deja ver el fondo pintado y nada se desenfoca: una interfaz serena con un acento contenido.

## Nomenclatura

Todos los selectores de elemento empiezan por `sone-` (`<sone-dialog>`, `<sone-switch>`) y todas las directivas de atributo por `sone` (`button[soneBtn]`, `[soneCard]`). Los símbolos de TypeScript empiezan por `Sone`.

::note
¿Quieres explorar todos los estados de un componente? [Storybook](/storybook/) los renderiza uno a uno con controles en directo.
::
