---
title: "Fontes"
description: "Fontes variáveis auto-hospedadas com os subconjuntos latin e latin-ext."
order: 6
---

`@surface-one/tokens` inclui todas as fontes que referencia — Inter, Geist, Geist Mono, Figtree, DM Sans, JetBrains Mono, Schibsted Grotesk e Source Serif 4 — como fontes variáveis WOFF2 auto-hospedadas. Nada é carregado de uma CDN.

## latin-ext é obrigatório

Cada família vem em dois arquivos: **latin** e **latin-ext**. O subconjunto latin sozinho não tem ą, ć, ę, ł, ń, ś, ź, ż (nem ő, ř, ș …), então o navegador desenharia esses glifos com uma fonte do sistema no meio da palavra. A divisão por `unicode-range` faz com que a página só baixe o arquivo latin-ext quando renderiza um desses caracteres.

```css
@font-face {
  font-family: "Figtree";
  font-weight: 300 900;
  font-display: swap;
  src: url("../fonts/figtree-latin-ext.woff2") format("woff2");
  unicode-range: U+0100-02BA, U+02BD-02C5, /* … */ U+A720-A7FF;
}
```

Textos em chinês e japonês recorrem à fonte CJK da própria plataforma por meio de cada pilha de fontes.

## Adicionando uma fonte

Uma nova família só é aceita com os dois subconjuntos. Adicione os dois arquivos WOFF2 em `packages/tokens/fonts/` e um par de regras `@font-face` em `fonts.css`.
