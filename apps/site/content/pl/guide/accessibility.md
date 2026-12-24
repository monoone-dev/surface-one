---
title: "Dostępność"
description: "Jak SurfaceOne spełnia WCAG 2.2 AA i za co nadal odpowiada Twoja aplikacja."
order: 7
---

SurfaceOne celuje w **WCAG 2.2 na poziomie AA**. Komponenty stosują WAI-ARIA Authoring Practices, a ta witryna dokumentacji jest testowana narzędziem axe-core na każdej stronie w trybie jasnym i ciemnym.

## Co robią komponenty

- Używają najpierw elementów natywnych — `<button>`, `<select>`, `<input type="checkbox">` — dzięki czemu obsługa klawiatury i czytników ekranu jest zapewniona od razu.
- Implementują wzorce ARIA: ujawnianie (`aria-expanded`, `aria-controls`), grupy radiowe z jednym przystankiem tabulatora i klawiszami strzałek, menu, okna dialogowe, które zatrzymują i przywracają fokus, `role="progressbar"` z wartościami.
- Pokazują widoczny pierścień fokusu na każdej interaktywnej części (`--focus-ring`).
- Respektują `prefers-reduced-motion` i utrzymują kontrast tekstu na poziomie co najmniej 4.5:1 w każdej skórce.

## Za co odpowiada Twoja aplikacja

- Nadaj każdemu przyciskowi z samą ikoną atrybut `aria-label`.
- Opisz etykietą każdą kontrolkę formularza — użyj `soneFieldLabel` lub `<label for>`.
- Ustaw `<html lang>` i znaczący tytuł dokumentu dla każdej trasy.
- Ogłaszaj istotne wyniki operacji asynchronicznych, np. za pomocą toastera lub regionu live.
