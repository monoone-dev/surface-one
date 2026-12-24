---
title: "Thèmes"
description: "Changez d’habillage, de mode de couleur et d’accent avec trois attributs, et redéfinissez n’importe quel token."
order: 4
---

Trois attributs sur `<html>` pilotent l’ensemble du système :

- `data-skin` — `surface`, `linen`, `studio`, `paper`, `minimalist` ou `neumorphism`.
- `data-theme` — `light`, `dark` ou `system` (en l’absence d’attribut, le système est également suivi).
- `data-accent` — `blue`, `teal`, `green`, `orange` ou `pink` ; sans attribut, l’accent propre à l’habillage est utilisé.

```html
<html lang="en" data-skin="surface" data-theme="dark" data-accent="teal">
```

## Éviter le flash d’un mauvais thème

Définissez les attributs avant le premier rendu grâce à un petit script en ligne dans `index.html` :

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

## Redéfinir des tokens

Chaque choix visuel est une propriété personnalisée. Redéclarez-en une sous le même sélecteur pour la modifier partout :

```css
:root[data-skin="surface"] {
  --radius: 1rem;
  --font-sans: "Figtree", system-ui, sans-serif;
}

:root[data-skin="surface"][data-theme="dark"] {
  --surface-base: oklch(18% 0.01 260);
}
```

Retrouvez tous les tokens, en direct, sur la page [Thème](/theme).
