---
title: "Polices"
description: "Des polices variables auto-hébergées avec les sous-ensembles latin et latin-ext."
order: 6
---

`@surface-one/tokens` embarque chaque police qu’il référence — Inter, Geist, Geist Mono, Figtree, DM Sans, JetBrains Mono, Schibsted Grotesk et Source Serif 4 — sous forme de polices variables WOFF2 auto-hébergées. Rien n’est chargé depuis un CDN.

## latin-ext est obligatoire

Chaque famille est livrée en deux fichiers : **latin** et **latin-ext**. Le sous-ensemble latin seul ne contient ni ą, ć, ę, ł, ń, ś, ź, ż (ni ő, ř, ș …) : le navigateur dessinerait alors ces glyphes avec une police système en plein mot. Grâce à un découpage par `unicode-range`, une page ne télécharge le fichier latin-ext que lorsqu’elle affiche l’un de ces caractères.

```css
@font-face {
  font-family: "Figtree";
  font-weight: 300 900;
  font-display: swap;
  src: url("../fonts/figtree-latin-ext.woff2") format("woff2");
  unicode-range: U+0100-02BA, U+02BD-02C5, /* … */ U+A720-A7FF;
}
```

Le texte chinois et japonais se replie sur la police CJK de la plateforme via chaque pile de polices.

## Ajouter une police

Une nouvelle famille n’est acceptée qu’avec les deux sous-ensembles. Ajoutez les deux fichiers WOFF2 dans `packages/tokens/fonts/` et une paire de règles `@font-face` dans `fonts.css`.
