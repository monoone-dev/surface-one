---
title: "Fuentes"
description: "Fuentes variables autoalojadas con los subconjuntos latin y latin-ext."
order: 6
---

`@surface-one/tokens` incluye todas las fuentes a las que hace referencia —Inter, Geist, Geist Mono, Figtree, DM Sans, JetBrains Mono, Schibsted Grotesk y Source Serif 4— como fuentes variables WOFF2 autoalojadas. No se carga nada desde una CDN.

## latin-ext es obligatorio

Cada familia incluye dos archivos: **latin** y **latin-ext**. El subconjunto latin por sí solo no contiene ą, ć, ę, ł, ń, ś, ź, ż (ni ő, ř, ș…), así que el navegador dibujaría esos glifos con una fuente del sistema a mitad de palabra. Gracias a la división por `unicode-range`, una página solo descarga el archivo latin-ext cuando renderiza alguno de esos caracteres.

```css
@font-face {
  font-family: "Figtree";
  font-weight: 300 900;
  font-display: swap;
  src: url("../fonts/figtree-latin-ext.woff2") format("woff2");
  unicode-range: U+0100-02BA, U+02BD-02C5, /* … */ U+A720-A7FF;
}
```

El texto en chino y japonés recurre a la fuente CJK de la plataforma a través de cada pila de fuentes.

## Añadir una fuente

Solo se acepta una familia nueva si incluye ambos subconjuntos. Añade los dos archivos WOFF2 a `packages/tokens/fonts/` y un par de reglas `@font-face` a `fonts.css`.
