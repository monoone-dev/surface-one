---
title: "Schriften"
description: "Selbst gehostete variable Schriften mit den Teilmengen latin und latin-ext."
order: 6
---

`@surface-one/tokens` enthält jede Schrift, auf die es verweist — Inter, Geist, Geist Mono, Figtree, DM Sans, JetBrains Mono, Schibsted Grotesk und Source Serif 4 — als selbst gehostete variable WOFF2-Schriften. Nichts wird von einem CDN geladen.

## latin-ext ist Pflicht

Jede Familie enthält zwei Dateien: **latin** und **latin-ext**. Die latin-Teilmenge allein enthält kein ą, ć, ę, ł, ń, ś, ź, ż (oder ő, ř, ș …), daher würde der Browser diese Glyphen mitten im Wort aus einer Systemschrift zeichnen. Durch die Aufteilung per `unicode-range` lädt eine Seite die latin-ext-Datei nur herunter, wenn sie eines dieser Zeichen darstellt.

```css
@font-face {
  font-family: "Figtree";
  font-weight: 300 900;
  font-display: swap;
  src: url("../fonts/figtree-latin-ext.woff2") format("woff2");
  unicode-range: U+0100-02BA, U+02BD-02C5, /* … */ U+A720-A7FF;
}
```

Chinesischer und japanischer Text fällt über den jeweiligen Font-Stack auf die CJK-Schrift der Plattform zurück.

## Eine Schrift hinzufügen

Eine neue Familie wird nur mit beiden Teilmengen akzeptiert. Fügen Sie die zwei WOFF2-Dateien zu `packages/tokens/fonts/` und ein Paar `@font-face`-Regeln zu `fonts.css` hinzu.
