---
title: "Barrierefreiheit"
description: "Wie SurfaceOne WCAG 2.2 AA erfüllt und wofür Ihre App weiterhin verantwortlich ist."
order: 7
---

SurfaceOne zielt auf **WCAG 2.2 Stufe AA**. Die Komponenten folgen den WAI-ARIA Authoring Practices, und diese Dokumentationsseite wird auf jeder Seite in Hell und Dunkel mit axe-core getestet.

## Was die Komponenten leisten

- Sie verwenden zuerst native Elemente — `<button>`, `<select>`, `<input type="checkbox">` —, sodass Tastatur- und Screenreader-Unterstützung ohne Zusatzaufwand bereitsteht.
- Sie setzen die ARIA-Muster um: Disclosure (`aria-expanded`, `aria-controls`), Radiogruppen mit einem Tab-Stopp und Pfeiltasten, Menüs, Dialoge, die den Fokus festhalten und wiederherstellen, `role="progressbar"` mit Werten.
- Sie zeigen auf jedem interaktiven Teil einen sichtbaren Fokusring (`--focus-ring`).
- Sie berücksichtigen `prefers-reduced-motion` und halten in jedem Skin einen Textkontrast von mindestens 4.5:1 ein.

## Wofür Ihre App verantwortlich ist

- Versehen Sie jeden reinen Icon-Button mit einem `aria-label`.
- Beschriften Sie jedes Formularsteuerelement — mit `soneFieldLabel` oder einem `<label for>`.
- Setzen Sie `<html lang>` und pro Route einen aussagekräftigen Dokumenttitel.
- Kündigen Sie wichtige asynchrone Ergebnisse an, zum Beispiel mit dem Toaster oder einer Live-Region.
