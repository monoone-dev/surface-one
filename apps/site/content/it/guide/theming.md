---
title: "Temi"
description: "Cambia skin, modalità colore e colore d'accento con tre attributi e sovrascrivi qualsiasi token."
order: 4
---

Tre attributi su `<html>` controllano l'intero sistema:

- `data-skin`: `surface`, `linen`, `studio`, `paper`, `minimalist` o `neumorphism`.
- `data-theme`: `light`, `dark` o `system` (anche senza attributo si segue il sistema).
- `data-accent`: `blue`, `teal`, `green`, `orange` o `pink`; senza attributo si usa l'accento proprio della skin.

```html
<html lang="en" data-skin="surface" data-theme="dark" data-accent="teal">
```

## Evita il lampeggiamento del tema sbagliato

Imposta gli attributi prima del primo rendering con un piccolo script inline in `index.html`:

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

## Sovrascrivi i token

Ogni scelta visiva è una proprietà personalizzata. Ridichiarala con lo stesso selettore per cambiarla ovunque:

```css
:root[data-skin="surface"] {
  --radius: 1rem;
  --font-sans: "Figtree", system-ui, sans-serif;
}

:root[data-skin="surface"][data-theme="dark"] {
  --surface-base: oklch(18% 0.01 260);
}
```

Consulta tutti i token, dal vivo, nella pagina [Tema](/theme).
