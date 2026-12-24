---
title: "Klasy pomocnicze"
description: "Globalne klasy pomocnicze układu i tekstu dołączone do arkusza stylów komponentów."
order: 5
---

`@surface-one/angular/styles.css` (oraz `@surface-one/vue/styles.css`, `@surface-one/react/styles.css`) zawierają kilka globalnych klas pomocniczych, dzięki którym aplikacja nie musi w każdym komponencie od nowa pisać tych samych kontenerów flex i stylów tekstu. Każda wartość to token.

## Układ

- `.stack` — kolumna flex; odstęp `--space-3`.
- `.cluster` — zawijany, wyśrodkowany w pionie rząd etykiet lub przycisków; odstęp `--space-2`.
- `.row` — wyśrodkowany rząd bez zawijania; `.row-between` rozsuwa jego krańce. Odstęp `--space-2`.
- `data-gap="1"` … `"8"` na każdej z nich wybiera stopień `--space-1` … `--space-8`.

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

## Tekst

- `.text-hint` — dodatkowa linia pod kontrolką lub pustym stanem: drugorzędny kolor, `sm`, normalna interlinia, bez marginesu.
- `.text-caption` — drobny druk: wyciszony kolor, `xs`.
- `.truncate` — jedna linia ucięta wielokropkiem; `min-width: 0` pozwala jej się zwężać w ścieżce flex lub grid.
- `.list-reset` — `<ul>` / `<ol>` bez punktorów, marginesu i dopełnienia.
- Dostępne są też `.text-secondary`, `.text-muted`, `.text-success`, `.text-danger`, `.section-label` i `.sr-only`.

```html
<p class="text-hint">Touch ID unlocks it for this session.</p>
<span class="text-caption">Edited 2 min ago</span>
<ul class="list-reset stack" data-gap="1">
  <li class="truncate">A long title that ends in an ellipsis…</li>
</ul>
```

::note
To zwykłe nazwy klas. Jeśli aplikacja używa już `.row` lub `.stack` do czegoś innego, reguła globalna zadziała i tam — zmień nazwę własnej klasy albo uwzględnij ustawiane przez nią właściwości.
::

## Reguły stylów

`@surface-one/stylelint-config` zamienia zasadę „tylko tokeny” w lint. Używa wyłącznie wbudowanych reguł stylelinta, czyta pliki `.css`, `.scss` i bloki `<style>` w plikach `.vue`, a każdy komunikat podaje token, którego należy użyć:

- Bez surowych kolorów — bez hex, nazw kolorów i `rgb()` / `hsl()` / `oklch()`. Użyj tokena motywu, np. `var(--text-primary)`, albo `color-mix()` na tokenach dla odcienia; `transparent` i `currentColor` są dozwolone.
- Bez surowych `px` w `gap`, `padding`, `margin`, `border-radius`, `box-shadow`, `font-size` i `letter-spacing`: użyj `--space-*`, `--radius-*`, `--shadow-*`, `--font-size-*` i `--tracking-*`. `0` jest w porządku, a rozmiary strukturalne (`width`, `height`, `min-*`, `max-*`, `inset`) zostają w pikselach.
- `z-index` bierze stopień z drabiny `--z-*` — `var(--z-raised)`, `var(--z-dropdown)`, `var(--z-modal)` … — albo jeden krok od niego, `calc(var(--z-raised) + 1)`.
- Linia włoskowa to `var(--border-width-thin) solid`, nigdy `1px solid`.
- `backdrop-filter` służy tylko do przyciemnienia skórki: `blur(var(--scrim-blur))`.
- Czasy trwania pochodzą z `--transition`, `--transition-fast` i stopni `--duration-*`, nigdy z surowych `ms` lub `s`.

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

Wyłącz reguły tylko dla plików, które definiują twoje własne tokeny. Gdy surowa wartość jest naprawdę strukturalna, wycisz tę jedną linię i podaj powód — wyłączenie bez powodu albo takie, które niczego nie wycisza, też jest błędem:

```css
.knob {
  /* stylelint-disable-next-line declaration-property-unit-disallowed-list -- the 3px halo is part of the glyph */
  box-shadow: 0 0 0 3px var(--surface-base);
}
```
