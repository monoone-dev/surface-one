---
title: "Hilfsklassen"
description: "Globale Layout- und Text-Hilfsklassen, die mit dem Komponenten-Stylesheet ausgeliefert werden."
order: 5
---

`@surface-one/angular/styles.css` (und `@surface-one/vue/styles.css`, `@surface-one/react/styles.css`) enthalten einige globale Hilfsklassen, damit eine App nicht in jeder Komponente dieselben Flex-Container und Textstile neu schreibt. Jeder Wert ist ein Token.

## Layout

- `.stack` — eine Flex-Spalte; Abstand `--space-3`.
- `.cluster` — eine umbrechende, vertikal zentrierte Reihe aus Chips oder Buttons; Abstand `--space-2`.
- `.row` — eine zentrierte Reihe ohne Umbruch; `.row-between` schiebt ihre Enden auseinander. Abstand `--space-2`.
- `data-gap="1"` … `"8"` wählt bei jeder davon die Stufe `--space-1` … `--space-8`.

```html
<section class="stack" data-gap="4">
  <header class="row-between">
    <h2 class="truncate">Quarterly planning</h2>
    <button soneBtn variant="outline" size="sm" type="button">Share</button>
  </header>
  <div class="cluster">
    <span soneBadge>Product</span>
    <span soneBadge variant="secondary">Design</span>
  </div>
</section>
```

## Text

- `.text-hint` — eine zusätzliche Zeile unter einem Steuerelement oder Leerzustand: sekundäre Farbe, `sm`, normale Zeilenhöhe, kein Rand.
- `.text-caption` — Kleingedrucktes: gedämpfte Farbe, `xs`.
- `.truncate` — eine Zeile, mit Auslassungspunkten gekürzt; `min-width: 0` lässt sie in einer Flex- oder Grid-Spur schrumpfen.
- `.list-reset` — ein `<ul>` / `<ol>` ohne Aufzählungszeichen, Rand und Innenabstand.
- Außerdem gibt es `.text-secondary`, `.text-muted`, `.text-success`, `.text-danger`, `.section-label` und `.sr-only`.

```html
<p class="text-hint">Touch ID unlocks it for this session.</p>
<span class="text-caption">Edited 2 min ago</span>
<ul class="list-reset stack" data-gap="1">
  <li class="truncate">A long title that ends in an ellipsis…</li>
</ul>
```

::note
Das sind gewöhnliche Klassennamen. Verwendet deine App `.row` oder `.stack` bereits für etwas anderes, greift die globale Regel auch dort — benenne deine Klasse um oder berücksichtige die Eigenschaften, die sie setzt.
::

## Stilregeln

`@surface-one/stylelint-config` macht aus der Regel „nur Tokens“ einen Lint. Es nutzt ausschließlich eingebaute stylelint-Regeln, liest `.css`, `.scss` und die `<style>`-Blöcke von `.vue`-Dateien, und jede Meldung nennt das Token, das stattdessen zu verwenden ist:

- Keine rohen Farben — kein Hex, keine Farbnamen, kein `rgb()` / `hsl()` / `oklch()`. Verwende ein Theme-Token wie `var(--text-primary)` oder `color-mix()` über Tokens für eine Tönung; `transparent` und `currentColor` bleiben erlaubt.
- Keine rohen `px` in `gap`, `padding`, `margin`, `border-radius`, `box-shadow`, `font-size` oder `letter-spacing`: verwende `--space-*`, `--radius-*`, `--shadow-*`, `--font-size-*` und `--tracking-*`. `0` ist erlaubt, und strukturelle Größen (`width`, `height`, `min-*`, `max-*`, `inset`) behalten ihre Pixel.
- `z-index` nimmt die `--z-*`-Leiter — `var(--z-raised)`, `var(--z-dropdown)`, `var(--z-modal)` … — oder eine Stufe neben einer Sprosse, `calc(var(--z-raised) + 1)`.
- Die Haarlinie ist `var(--border-width-thin) solid`, nie `1px solid`.
- `backdrop-filter` ist nur der Scrim des Skins: `blur(var(--scrim-blur))`.
- Dauern kommen aus `--transition`, `--transition-fast` und den `--duration-*`-Stufen, nie aus rohen `ms` oder `s`.

```bash
npm install -D stylelint @surface-one/stylelint-config
# or from GitHub Packages, under the same alias as the other packages:
npm install -D stylelint @surface-one/stylelint-config@npm:@monoone-dev/surface-one-stylelint-config
```

```js
// stylelint.config.mjs
export default {
  extends: ["@surface-one/stylelint-config"],
  // Your own token definitions are the one place raw values belong.
  ignoreFiles: ["src/styles/tokens/**"],
};
```

Nimm nur die Dateien aus, die deine eigenen Tokens definieren. Ist ein roher Wert wirklich strukturell, schalte genau diese eine Zeile stumm und nenne den Grund — eine Deaktivierung ohne Grund oder eine, die nichts stummschaltet, ist ebenfalls ein Fehler:

```css
.knob {
  /* stylelint-disable-next-line declaration-property-unit-disallowed-list -- the 3px halo is part of the glyph */
  box-shadow: 0 0 0 3px var(--surface-base);
}
```
