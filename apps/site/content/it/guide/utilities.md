---
title: "Utility"
description: "Classi di supporto globali per layout e testo incluse nel foglio di stile dei componenti."
order: 5
---

`@surface-one/angular/styles.css` (e `@surface-one/vue/styles.css`, `@surface-one/react/styles.css`) includono alcune classi di supporto globali, così un'app non riscrive gli stessi contenitori flex e stili di testo in ogni componente. Ogni valore è un token.

## Layout

- `.stack` — una colonna flex; spaziatura `--space-3`.
- `.cluster` — una riga di chip o pulsanti che va a capo, centrata in verticale; spaziatura `--space-2`.
- `.row` — una riga centrata che non va a capo; `.row-between` allontana le sue estremità. Spaziatura `--space-2`.
- `data-gap="1"` … `"8"` su una qualsiasi di esse sceglie il passo `--space-1` … `--space-8`.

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

## Testo

- `.text-hint` — una riga secondaria sotto un controllo o uno stato vuoto: colore secondario, `sm`, interlinea normale, nessun margine.
- `.text-caption` — testo piccolo: colore attenuato, `xs`.
- `.truncate` — una riga troncata con i puntini di sospensione; `min-width: 0` le permette di restringersi in una traccia flex o grid.
- `.list-reset` — un `<ul>` / `<ol>` senza punti elenco, margine o padding.
- Ci sono anche `.text-secondary`, `.text-muted`, `.text-success`, `.text-danger`, `.section-label` e `.sr-only`.

```html
<p class="text-hint">Touch ID unlocks it for this session.</p>
<span class="text-caption">Edited 2 min ago</span>
<ul class="list-reset stack" data-gap="1">
  <li class="truncate">A long title that ends in an ellipsis…</li>
</ul>
```

::note
Sono normali nomi di classe. Se la tua app usa già `.row` o `.stack` per altro, la regola globale si applica anche lì: rinomina la tua classe o tieni conto delle proprietà che imposta.
::

## Regole di stile

`@surface-one/stylelint-config` trasforma la regola «solo token» in un lint. Usa solo le regole native di stylelint, legge i file `.css`, `.scss` e i blocchi `<style>` dei file `.vue`, e ogni messaggio indica il token da usare:

- Niente colori grezzi: niente hex, colori con nome o `rgb()` / `hsl()` / `oklch()`. Usa un token del tema come `var(--text-primary)`, oppure `color-mix()` sui token per una tinta; `transparent` e `currentColor` restano ammessi.
- Niente `px` grezzi in `gap`, `padding`, `margin`, `border-radius`, `box-shadow`, `font-size` o `letter-spacing`: usa `--space-*`, `--radius-*`, `--shadow-*`, `--font-size-*` e `--tracking-*`. `0` va bene, e le dimensioni strutturali (`width`, `height`, `min-*`, `max-*`, `inset`) restano in pixel.
- `z-index` usa la scala `--z-*` — `var(--z-raised)`, `var(--z-dropdown)`, `var(--z-modal)` … — o un passo da un gradino, `calc(var(--z-raised) + 1)`.
- La linea sottile è `var(--border-width-thin) solid`, mai `1px solid`.
- `backdrop-filter` è solo il velo della skin: `blur(var(--scrim-blur))`.
- Le durate vengono da `--transition`, `--transition-fast` e dai passi `--duration-*`, mai da `ms` o `s` grezzi.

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

Escludi solo i file che definiscono i tuoi token. Quando un valore grezzo è davvero strutturale, silenzia quella sola riga e spiega il motivo: anche una disattivazione senza motivo, o che non silenzia nulla, è un errore:

```css
.knob {
  /* stylelint-disable-next-line declaration-property-unit-disallowed-list -- the 3px halo is part of the glyph */
  box-shadow: 0 0 0 3px var(--surface-base);
}
```
