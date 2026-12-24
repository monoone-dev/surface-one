---
title: "Temas"
description: "Cambia de skin, modo de color y acento con tres atributos, y sobrescribe cualquier token."
order: 4
---

Tres atributos en `<html>` controlan todo el sistema:

- `data-skin`: `surface`, `linen`, `studio`, `paper`, `minimalist` o `neumorphism`.
- `data-theme`: `light`, `dark` o `system` (sin atributo también sigue al sistema).
- `data-accent`: `blue`, `teal`, `green`, `orange` o `pink`; sin atributo se usa el acento propio del skin.

```html
<html lang="en" data-skin="surface" data-theme="dark" data-accent="teal">
```

## Evita el parpadeo del tema incorrecto

Define los atributos antes del primer pintado con un pequeño script en línea en `index.html`:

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

## Sobrescribe tokens

Cada decisión visual es una propiedad personalizada. Redeclárala bajo el mismo selector para cambiarla en todas partes:

```css
:root[data-skin="surface"] {
  --radius: 1rem;
  --font-sans: "Figtree", system-ui, sans-serif;
}

:root[data-skin="surface"][data-theme="dark"] {
  --surface-base: oklch(18% 0.01 260);
}
```

Consulta todos los tokens, en directo, en la página [Tema](/theme).
