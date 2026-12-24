---
title: "Theming"
description: "Skins, Farbmodi und Akzente mit drei Attributen umschalten und beliebige Tokens überschreiben."
order: 4
---

Drei Attribute auf `<html>` steuern das gesamte System:

- `data-skin` — `surface`, `linen`, `studio`, `paper`, `minimalist` oder `neumorphism`.
- `data-theme` — `light`, `dark` oder `system` (ohne Attribut wird ebenfalls dem System gefolgt).
- `data-accent` — `blue`, `teal`, `green`, `orange` oder `pink`; ohne Attribut wird der Akzent des Skins verwendet.

```html
<html lang="en" data-skin="surface" data-theme="dark" data-accent="teal">
```

## Aufblitzen des falschen Themes vermeiden

Setzen Sie die Attribute vor dem ersten Rendern mit einem kleinen Inline-Skript in `index.html`:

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

## Tokens überschreiben

Jede visuelle Entscheidung ist eine Custom Property. Deklarieren Sie sie unter demselben Selektor neu, um sie überall zu ändern:

```css
:root[data-skin="surface"] {
  --radius: 1rem;
  --font-sans: "Figtree", system-ui, sans-serif;
}

:root[data-skin="surface"][data-theme="dark"] {
  --surface-base: oklch(18% 0.01 260);
}
```

Alle Tokens live finden Sie auf der Seite [Theme](/theme).
