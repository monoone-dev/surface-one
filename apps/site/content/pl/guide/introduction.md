---
title: "Wprowadzenie"
description: "Czym jest SurfaceOne, na czym jest zbudowany i jak pakiety do siebie pasują."
order: 1
---

SurfaceOne to system projektowy stojący za IndexOne, wyodrębniony do pakietów, z których może korzystać każda aplikacja. Opiera się na konwencjach **shadcn/ui**, przeniesionych do Angulara poprzez anatomię **spartan/ui**, a każdą wartość odczytuje z tokenów projektowych.

## Pakiety

- `@surface-one/tokens` — CSS niezależny od frameworka: tokeny, sześć skórek w trybie jasnym i ciemnym, akcenty oraz fonty latin-ext.
- `@surface-one/angular` — komponenty. Każda rodzina komponentów ma własny punkt wejścia, np. `@surface-one/angular/button`.

`@surface-one/vue` przenosi te same komponenty do Vue 3 i Nuxt (z modułem `@surface-one/vue/nuxt`), a `@surface-one/react` do Reacta 19 i Next.js. Wszystkie współdzielą `@surface-one/tokens`, więc motyw wygląda identycznie w każdym frameworku.

`@surface-one/react-native` przenosi je na iOS i Androida, z tymi samymi tokenami rozwiązanymi dla React Native. Zobacz [React Native](/guide/react-native).

## Zbudowany na spartan/ui, shadcn/ui i Nuxt UI

- **spartan/ui** (ng-spartan) — anatomia Angulara: części oparte na dyrektywach, nazwy wejść i zachowanie.
- **shadcn/ui** — rdzeń wizualny: warianty, rozmiary i style, na których zbudowane są nasze skórki.
- **Nuxt UI** — dokumentacja: kategorie komponentów, szablony, serwer MCP i umiejętności agentów.

## Zasady

- **Wyłącznie tokeny.** Komponenty korzystają z `var(--token)`; skórka deklaruje tokeny na nowo i nigdy nie tworzy odgałęzienia komponentu.
- **Najpierw natywne elementy.** Przycisk to `<button>`, lista wyboru to `<select>`. ARIA uzupełnia luki, które pozostawia natywny HTML.
- **Sygnały i tryb zoneless.** Komponenty standalone, OnPush, wejścia, modele i wyjścia oparte na sygnałach.
- **Nieprzezroczyste wyspy na jednej tafli szkła.** Treść zawsze leży na nieprzezroczystej powierzchni; malowane tło widać tylko w ramie aplikacji i nic się nie rozmywa — spokojna oprawa z powściągliwym akcentem.

## Nazewnictwo

Każdy selektor elementu zaczyna się od `sone-` (`<sone-dialog>`, `<sone-switch>`), a każda dyrektywa atrybutowa od `sone` (`button[soneBtn]`, `[soneCard]`). Symbole TypeScript zaczynają się od `Sone`.

::note
Chcesz sprawdzić każdy stan komponentu? [Storybook](/storybook/) renderuje każdy z nich z kontrolkami na żywo.
::
