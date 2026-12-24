---
title: "Utilitários"
description: "Classes auxiliares globais de layout e texto incluídas na folha de estilos dos componentes."
order: 5
---

`@surface-one/angular/styles.css` (e `@surface-one/vue/styles.css`, `@surface-one/react/styles.css`) incluem algumas classes auxiliares globais, para que um app não reescreva os mesmos contêineres flex e estilos de texto em cada componente. Cada valor é um token.

## Layout

- `.stack` — uma coluna flex; espaçamento `--space-3`.
- `.cluster` — uma linha de chips ou botões que quebra e fica centralizada na vertical; espaçamento `--space-2`.
- `.row` — uma linha centralizada que não quebra; `.row-between` afasta suas pontas. Espaçamento `--space-2`.
- `data-gap="1"` … `"8"` em qualquer uma delas escolhe o passo `--space-1` … `--space-8`.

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

- `.text-hint` — uma linha secundária sob um controle ou um estado vazio: cor secundária, `sm`, entrelinha normal, sem margem.
- `.text-caption` — letra miúda: cor atenuada, `xs`.
- `.truncate` — uma linha cortada com reticências; `min-width: 0` permite que ela encolha dentro de uma trilha flex ou grid.
- `.list-reset` — um `<ul>` / `<ol>` sem marcadores, margem ou preenchimento.
- Também existem `.text-secondary`, `.text-muted`, `.text-success`, `.text-danger`, `.section-label` e `.sr-only`.

```html
<p class="text-hint">Touch ID unlocks it for this session.</p>
<span class="text-caption">Edited 2 min ago</span>
<ul class="list-reset stack" data-gap="1">
  <li class="truncate">A long title that ends in an ellipsis…</li>
</ul>
```

::note
São nomes de classe comuns. Se o seu app já usa `.row` ou `.stack` para outra coisa, a regra global também se aplica ali: renomeie a sua classe ou considere as propriedades que ela define.
::

## Regras de estilo

`@surface-one/stylelint-config` transforma a regra de «apenas tokens» num lint. Usa só regras nativas do stylelint, lê arquivos `.css`, `.scss` e os blocos `<style>` dos arquivos `.vue`, e cada mensagem indica o token a usar:

- Sem cores cruas: nada de hex, cores nomeadas ou `rgb()` / `hsl()` / `oklch()`. Use um token do tema como `var(--text-primary)`, ou `color-mix()` sobre tokens para um tom; `transparent` e `currentColor` continuam permitidos.
- Sem `px` crus em `gap`, `padding`, `margin`, `border-radius`, `box-shadow`, `font-size` ou `letter-spacing`: use `--space-*`, `--radius-*`, `--shadow-*`, `--font-size-*` e `--tracking-*`. `0` é permitido, e os tamanhos estruturais (`width`, `height`, `min-*`, `max-*`, `inset`) mantêm os seus pixels.
- `z-index` usa a escala `--z-*` — `var(--z-raised)`, `var(--z-dropdown)`, `var(--z-modal)` … — ou um passo a partir de um degrau, `calc(var(--z-raised) + 1)`.
- A linha fina é `var(--border-width-thin) solid`, nunca `1px solid`.
- `backdrop-filter` é apenas o véu da skin: `blur(var(--scrim-blur))`.
- As durações vêm de `--transition`, `--transition-fast` e dos passos `--duration-*`, nunca de `ms` ou `s` crus.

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

Isente apenas os arquivos que definem os seus próprios tokens. Quando um valor cru é realmente estrutural, silencie essa única linha e diga porquê — uma desativação sem motivo, ou que não silencia nada, também é um erro:

```css
.knob {
  /* stylelint-disable-next-line declaration-property-unit-disallowed-list -- the 3px halo is part of the glyph */
  box-shadow: 0 0 0 3px var(--surface-base);
}
```
