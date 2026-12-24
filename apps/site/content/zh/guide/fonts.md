---
title: "字体"
description: "自托管的可变字体，包含 latin 和 latin-ext 子集。"
order: 6
---

`@surface-one/tokens` 内置了其引用的所有字体——Inter、Geist、Geist Mono、Figtree、DM Sans、JetBrains Mono、Schibsted Grotesk 和 Source Serif 4——均为自托管的 WOFF2 可变字体，不从任何 CDN 加载。

## latin-ext 是必需的

每个字体系列都提供两个文件：**latin** 和 **latin-ext**。仅 latin 子集不包含 ą、ć、ę、ł、ń、ś、ź、ż（以及 ő、ř、ș 等），浏览器会在单词中途改用系统字体绘制这些字形。借助 `unicode-range` 拆分，页面只有在渲染这些字符时才会下载 latin-ext 文件。

```css
@font-face {
  font-family: "Figtree";
  font-weight: 300 900;
  font-display: swap;
  src: url("../fonts/figtree-latin-ext.woff2") format("woff2");
  unicode-range: U+0100-02BA, U+02BD-02C5, /* … */ U+A720-A7FF;
}
```

中文和日文文本会通过各字体栈回退到平台自带的 CJK 字体。

## 添加字体

新字体系列必须同时提供两个子集才会被接受。将两个 WOFF2 文件添加到 `packages/tokens/fonts/`，并在 `fonts.css` 中添加一对 `@font-face` 规则。
