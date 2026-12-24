---
title: "Fonty"
description: "Hostowane lokalnie fonty zmienne z podzbiorami latin i latin-ext."
order: 6
---

`@surface-one/tokens` zawiera każdy font, do którego się odwołuje — Inter, Geist, Geist Mono, Figtree, DM Sans, JetBrains Mono, Schibsted Grotesk i Source Serif 4 — jako hostowane lokalnie fonty zmienne WOFF2. Nic nie jest ładowane z CDN.

## latin-ext jest obowiązkowy

Każda rodzina zawiera dwa pliki: **latin** i **latin-ext**. Sam podzbiór latin nie ma znaków ą, ć, ę, ł, ń, ś, ź, ż (ani ő, ř, ș …), więc przeglądarka rysowałaby te glify fontem systemowym w środku słowa. Podział przez `unicode-range` sprawia, że strona pobiera plik latin-ext tylko wtedy, gdy renderuje jeden z tych znaków.

```css
@font-face {
  font-family: "Figtree";
  font-weight: 300 900;
  font-display: swap;
  src: url("../fonts/figtree-latin-ext.woff2") format("woff2");
  unicode-range: U+0100-02BA, U+02BD-02C5, /* … */ U+A720-A7FF;
}
```

Tekst chiński i japoński korzysta z fontu CJK platformy, określonego w każdym stosie fontów.

## Dodawanie fontu

Nowa rodzina jest akceptowana tylko z oboma podzbiorami. Dodaj dwa pliki WOFF2 do `packages/tokens/fonts/` oraz parę reguł `@font-face` do `fonts.css`.
