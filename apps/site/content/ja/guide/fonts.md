---
title: "フォント"
description: "latin と latin-ext のサブセットを備えたセルフホストの可変フォント。"
order: 6
---

`@surface-one/tokens` は参照するすべてのフォント（Inter、Geist、Geist Mono、Figtree、DM Sans、JetBrains Mono、Schibsted Grotesk、Source Serif 4）を、セルフホストの WOFF2 可変フォントとして同梱しています。CDN からは何も読み込みません。

## latin-ext は必須

各ファミリーは **latin** と **latin-ext** の 2 つのファイルを提供します。latin サブセットだけでは ą、ć、ę、ł、ń、ś、ź、ż（や ő、ř、ș など）が含まれないため、ブラウザーは単語の途中でそれらのグリフをシステムフォントで描画してしまいます。`unicode-range` で分割しておけば、ページはそうした文字を描画するときにだけ latin-ext ファイルをダウンロードします。

```css
@font-face {
  font-family: "Figtree";
  font-weight: 300 900;
  font-display: swap;
  src: url("../fonts/figtree-latin-ext.woff2") format("woff2");
  unicode-range: U+0100-02BA, U+02BD-02C5, /* … */ U+A720-A7FF;
}
```

中国語と日本語のテキストは、各フォントスタックを通じてプラットフォーム標準の CJK フォントにフォールバックします。

## フォントを追加する

新しいファミリーは、両方のサブセットがそろっている場合にのみ受け付けます。2 つの WOFF2 ファイルを `packages/tokens/fonts/` に追加し、`fonts.css` に `@font-face` ルールを 1 組追加してください。
