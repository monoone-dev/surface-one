---
title: "Temas"
description: "Troque skins, modos de cor e cores de destaque com três atributos, e sobrescreva qualquer token."
order: 4
---

Três atributos em `<html>` controlam todo o sistema:

- `data-skin` — `surface`, `linen`, `studio`, `paper`, `minimalist` ou `neumorphism`.
- `data-theme` — `light`, `dark` ou `system` (sem o atributo, o sistema também é seguido).
- `data-accent` — `blue`, `teal`, `green`, `orange` ou `pink`; sem o atributo, vale a cor de destaque da própria skin.

```html
<html lang="en" data-skin="surface" data-theme="dark" data-accent="teal">
```

## Evite o flash do tema errado

Defina os atributos antes da primeira renderização com um pequeno script inline no `index.html`:

```html
<script>
  try {
    const s = JSON.parse(localStorage.getItem("theme") ?? "{}");
    const r = document.documentElement;
    r.dataset.skin = s.skin ?? "surface";
    if (s.mode) r.dataset.theme = s.mode;
    if (s.accent) r.dataset.accent = s.accent;
  } catch {}
</script>
```

## Sobrescreva tokens

Toda decisão visual é uma propriedade personalizada. Redeclare uma sob o mesmo seletor para alterá-la em todo lugar:

```css
:root[data-skin="surface"] {
  --radius: 1rem;
  --font-sans: "Figtree", system-ui, sans-serif;
}

:root[data-skin="surface"][data-theme="dark"] {
  --surface-base: oklch(18% 0.01 260);
}
```

Veja todos os tokens, ao vivo, na página [Tema](/theme).
