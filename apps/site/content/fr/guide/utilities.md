---
title: "Utilitaires"
description: "Classes utilitaires globales de mise en page et de texte fournies avec la feuille de style des composants."
order: 5
---

`@surface-one/angular/styles.css` (et `@surface-one/vue/styles.css`, `@surface-one/react/styles.css`) incluent quelques classes utilitaires globales, pour qu'une app ne réécrive pas les mêmes conteneurs flex et styles de texte dans chaque composant. Chaque valeur est un token.

## Mise en page

- `.stack` — une colonne flex ; espacement `--space-3`.
- `.cluster` — une rangée de puces ou de boutons qui passe à la ligne, centrée verticalement ; espacement `--space-2`.
- `.row` — une rangée centrée sans retour à la ligne ; `.row-between` écarte ses extrémités. Espacement `--space-2`.
- `data-gap="1"` … `"8"` sur l'une d'elles choisit le pas `--space-1` … `--space-8`.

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

## Texte

- `.text-hint` — une ligne secondaire sous un contrôle ou un état vide : couleur secondaire, `sm`, interligne normal, sans marge.
- `.text-caption` — petits caractères : couleur atténuée, `xs`.
- `.truncate` — une ligne coupée par des points de suspension ; `min-width: 0` lui permet de rétrécir dans une piste flex ou grid.
- `.list-reset` — un `<ul>` / `<ol>` sans puces, marge ni remplissage.
- `.text-secondary`, `.text-muted`, `.text-success`, `.text-danger`, `.section-label` et `.sr-only` sont aussi disponibles.

```html
<p class="text-hint">Touch ID unlocks it for this session.</p>
<span class="text-caption">Edited 2 min ago</span>
<ul class="list-reset stack" data-gap="1">
  <li class="truncate">A long title that ends in an ellipsis…</li>
</ul>
```

::note
Ce sont des noms de classe ordinaires. Si votre app utilise déjà `.row` ou `.stack` pour autre chose, la règle globale s'y applique aussi : renommez votre classe ou tenez compte des propriétés qu'elle définit.
::

## Règles de style

`@surface-one/stylelint-config` transforme la règle « uniquement des tokens » en lint. Il n'utilise que les règles natives de stylelint, lit les fichiers `.css`, `.scss` et les blocs `<style>` des fichiers `.vue`, et chaque message indique le token à utiliser :

- Pas de couleurs brutes : ni hex, ni couleurs nommées, ni `rgb()` / `hsl()` / `oklch()`. Utilisez un token du thème comme `var(--text-primary)`, ou `color-mix()` sur des tokens pour une teinte ; `transparent` et `currentColor` restent autorisés.
- Pas de `px` bruts dans `gap`, `padding`, `margin`, `border-radius`, `box-shadow`, `font-size` ou `letter-spacing` : utilisez `--space-*`, `--radius-*`, `--shadow-*`, `--font-size-*` et `--tracking-*`. `0` est accepté, et les tailles structurelles (`width`, `height`, `min-*`, `max-*`, `inset`) gardent leurs pixels.
- `z-index` prend l'échelle `--z-*` — `var(--z-raised)`, `var(--z-dropdown)`, `var(--z-modal)` … — ou un cran autour d'un échelon, `calc(var(--z-raised) + 1)`.
- Le filet est `var(--border-width-thin) solid`, jamais `1px solid`.
- `backdrop-filter` est réservé au voile du skin : `blur(var(--scrim-blur))`.
- Les durées viennent de `--transition`, `--transition-fast` et des paliers `--duration-*`, jamais de `ms` ou `s` bruts.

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

N'exemptez que les fichiers qui définissent vos propres tokens. Quand une valeur brute est vraiment structurelle, désactivez cette seule ligne et dites pourquoi — une désactivation sans raison, ou qui ne masque rien, est aussi une erreur :

```css
.knob {
  /* stylelint-disable-next-line declaration-property-unit-disallowed-list -- the 3px halo is part of the glyph */
  box-shadow: 0 0 0 3px var(--surface-base);
}
```
