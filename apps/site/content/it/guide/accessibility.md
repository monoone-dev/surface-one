---
title: "Accessibilità"
description: "Come SurfaceOne soddisfa le WCAG 2.2 AA e di cosa resta responsabile la tua app."
order: 7
---

SurfaceOne punta al **livello AA delle WCAG 2.2**. I componenti seguono le WAI-ARIA Authoring Practices e questo sito di documentazione viene testato con axe-core su ogni pagina, in modalità chiara e scura.

## Cosa fanno i componenti

- Usano prima gli elementi nativi (`<button>`, `<select>`, `<input type="checkbox">`), così il supporto per tastiera e screen reader è garantito senza sforzo.
- Implementano i pattern ARIA: disclosure (`aria-expanded`, `aria-controls`), gruppi radio con un solo punto di tabulazione e tasti freccia, menu, dialoghi che intrappolano e ripristinano il focus, `role="progressbar"` con valori.
- Mostrano un anello di focus visibile su ogni parte interattiva (`--focus-ring`).
- Rispettano `prefers-reduced-motion` e mantengono un contrasto del testo di almeno 4,5:1 in ogni skin.

## Di cosa è responsabile la tua app

- Assegna un `aria-label` a ogni pulsante con sola icona.
- Etichetta ogni controllo di modulo: usa `soneFieldLabel` o un `<label for>`.
- Imposta `<html lang>` e un titolo del documento significativo per ogni route.
- Annuncia i risultati asincroni rilevanti, ad esempio con il toaster o una live region.
