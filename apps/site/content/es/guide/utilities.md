---
title: "Utilidades"
description: "Clases auxiliares globales de diseño y texto incluidas en la hoja de estilos de los componentes."
order: 5
---

`@surface-one/angular/styles.css` (y `@surface-one/vue/styles.css`, `@surface-one/react/styles.css`) incluyen algunas clases auxiliares globales para que una app no reescriba los mismos contenedores flex y estilos de texto en cada componente. Cada valor es un token.

## Diseño

- `.stack` — una columna flex; separación `--space-3`.
- `.cluster` — una fila de chips o botones que se ajusta y está centrada verticalmente; separación `--space-2`.
- `.row` — una fila centrada que no se ajusta; `.row-between` separa sus extremos. Separación `--space-2`.
- `data-gap="1"` … `"8"` en cualquiera de ellas elige el paso `--space-1` … `--space-8`.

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

## Texto

- `.text-hint` — una línea secundaria bajo un control o un estado vacío: color secundario, `sm`, interlineado normal, sin margen.
- `.text-caption` — letra pequeña: color atenuado, `xs`.
- `.truncate` — una línea recortada con puntos suspensivos; `min-width: 0` le permite encogerse dentro de una pista flex o grid.
- `.list-reset` — un `<ul>` / `<ol>` sin viñetas, margen ni relleno.
- También están `.text-secondary`, `.text-muted`, `.text-success`, `.text-danger`, `.section-label` y `.sr-only`.

```html
<p class="text-hint">Touch ID unlocks it for this session.</p>
<span class="text-caption">Edited 2 min ago</span>
<ul class="list-reset stack" data-gap="1">
  <li class="truncate">A long title that ends in an ellipsis…</li>
</ul>
```

::note
Son nombres de clase normales. Si tu app ya usa `.row` o `.stack` para otra cosa, la regla global también se aplica allí: renombra tu clase o ten en cuenta las propiedades que define.
::

## Reglas de estilo

`@surface-one/stylelint-config` convierte la regla de «solo tokens» en un lint. Usa solo reglas nativas de stylelint, lee archivos `.css`, `.scss` y los bloques `<style>` de los archivos `.vue`, y cada mensaje indica el token que debes usar:

- Sin colores en bruto: nada de hex, colores con nombre ni `rgb()` / `hsl()` / `oklch()`. Usa un token del tema como `var(--text-primary)`, o `color-mix()` sobre tokens para un matiz; `transparent` y `currentColor` siguen permitidos.
- Sin `px` en bruto en `gap`, `padding`, `margin`, `border-radius`, `box-shadow`, `font-size` ni `letter-spacing`: usa `--space-*`, `--radius-*`, `--shadow-*`, `--font-size-*` y `--tracking-*`. `0` está permitido, y los tamaños estructurales (`width`, `height`, `min-*`, `max-*`, `inset`) conservan sus píxeles.
- `z-index` usa la escala `--z-*` — `var(--z-raised)`, `var(--z-dropdown)`, `var(--z-modal)` … — o un paso respecto a un peldaño, `calc(var(--z-raised) + 1)`.
- La línea fina es `var(--border-width-thin) solid`, nunca `1px solid`.
- `backdrop-filter` es solo el velo de la piel: `blur(var(--scrim-blur))`.
- Las duraciones vienen de `--transition`, `--transition-fast` y los pasos `--duration-*`, nunca de `ms` o `s` en bruto.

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

Exime solo los archivos que definen tus propios tokens. Cuando un valor en bruto es realmente estructural, silencia esa única línea y explica por qué; una desactivación sin motivo, o que no silencia nada, también es un error:

```css
.knob {
  /* stylelint-disable-next-line declaration-property-unit-disallowed-list -- the 3px halo is part of the glyph */
  box-shadow: 0 0 0 3px var(--surface-base);
}
```
