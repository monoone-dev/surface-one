---
title: "Font"
description: "Font variabili self-hosted con i sottoinsiemi latin e latin-ext."
order: 6
---

`@surface-one/tokens` include tutti i font a cui fa riferimento (Inter, Geist, Geist Mono, Figtree, DM Sans, JetBrains Mono, Schibsted Grotesk e Source Serif 4) come font variabili WOFF2 self-hosted. Nulla viene caricato da una CDN.

## latin-ext è obbligatorio

Ogni famiglia comprende due file: **latin** e **latin-ext**. Il solo sottoinsieme latin non contiene ą, ć, ę, ł, ń, ś, ź, ż (né ő, ř, ș…), quindi il browser disegnerebbe quei glifi con un font di sistema a metà parola. Grazie alla suddivisione per `unicode-range`, una pagina scarica il file latin-ext solo quando visualizza uno di quei caratteri.

```css
@font-face {
  font-family: "Figtree";
  font-weight: 300 900;
  font-display: swap;
  src: url("../fonts/figtree-latin-ext.woff2") format("woff2");
  unicode-range: U+0100-02BA, U+02BD-02C5, /* … */ U+A720-A7FF;
}
```

Il testo in cinese e giapponese ricade sul font CJK della piattaforma tramite ciascuno stack di font.

## Aggiungere un font

Una nuova famiglia viene accettata solo con entrambi i sottoinsiemi. Aggiungi i due file WOFF2 in `packages/tokens/fonts/` e una coppia di regole `@font-face` in `fonts.css`.
