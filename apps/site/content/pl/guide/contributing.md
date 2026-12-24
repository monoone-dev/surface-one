---
title: "Współtworzenie"
description: "Gałęzie, Conventional Commits, pull requesty i właściciele kodu."
order: 12
---

SurfaceOne stosuje te same zasady co IndexOne.

## Gałęzie i commity

- Nazwy gałęzi mają postać `<type>/<kebab-slug>`, np. `feat/sone-calendar`.
- Nagłówki commitów i tytuły PR są zgodne z Conventional Commits: `<type>(<scope>): <subject>`, maksymalnie 100 znaków, temat małymi literami.
- Żadnych przypisań autorstwa — bez stopek współautorstwa AI ani dopisków „generated with”.

```bash
git switch -c feat/sone-calendar
git commit -m "feat(calendar): add the sone-calendar component"
```

## Pull requesty

Treść PR to szablon repozytorium: jeden krótki wiersz na każdą rzeczywistą zmianę, prostym językiem angielskim. Każdy PR wymaga zatwierdzenia przez właściciela kodu.

## Dodawanie komponentu

- Utwórz `packages/angular/<name>/` z komponentem, `index.ts` i `ng-package.json`.
- Używaj wyłącznie prefiksu selektora `sone-`, OnPush, wejść opartych na sygnałach i tokenów.
- Dodaj `<name>.stories.ts` i zarejestruj komponent w katalogu dokumentacji wraz z demem.
