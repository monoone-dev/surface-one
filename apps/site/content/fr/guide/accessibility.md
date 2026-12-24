---
title: "Accessibilité"
description: "Comment SurfaceOne respecte le niveau AA des WCAG 2.2 et ce qui reste à la charge de votre application."
order: 7
---

SurfaceOne vise le **niveau AA des WCAG 2.2**. Les composants suivent les WAI-ARIA Authoring Practices, et ce site de documentation est testé avec axe-core sur chaque page, en mode clair comme en mode sombre.

## Ce que font les composants

- Utiliser d’abord les éléments natifs — `<button>`, `<select>`, `<input type="checkbox">` — pour bénéficier gratuitement de la prise en charge du clavier et des lecteurs d’écran.
- Câbler les patterns ARIA : divulgation (`aria-expanded`, `aria-controls`), groupes radio avec un seul arrêt de tabulation et les flèches, menus, boîtes de dialogue qui piègent puis restaurent le focus, `role="progressbar"` avec ses valeurs.
- Afficher un anneau de focus visible sur chaque partie interactive (`--focus-ring`).
- Respecter `prefers-reduced-motion` et maintenir un contraste du texte d’au moins 4,5:1 dans chaque habillage.

## Ce qui revient à votre application

- Donner un `aria-label` à chaque bouton composé d’une seule icône.
- Étiqueter chaque contrôle de formulaire — avec `soneFieldLabel` ou un `<label for>`.
- Définir `<html lang>` et un titre de document pertinent pour chaque route.
- Annoncer les résultats asynchrones importants, par exemple avec le toaster ou une région live.
