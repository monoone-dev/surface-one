---
title: "テーマ設定"
description: "3 つの属性でスキン、カラーモード、アクセントカラーを切り替え、任意のトークンを上書きします。"
order: 4
---

`<html>` に付ける 3 つの属性がシステム全体を制御します：

- `data-skin` — `surface`、`linen`、`studio`、`paper`、`minimalist`、`neumorphism` のいずれか。
- `data-theme` — `light`、`dark`、`system` のいずれか（属性がない場合もシステム設定に従います）。
- `data-accent` — `blue`、`teal`、`green`、`orange`、`pink` のいずれか。属性がない場合はスキン固有のアクセントカラーを使います。

```html
<html lang="en" data-skin="surface" data-theme="dark" data-accent="teal">
```

## 誤ったテーマのちらつきを防ぐ

`index.html` に小さなインラインスクリプトを置き、最初の描画より前に属性を設定します：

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

## トークンを上書きする

見た目に関するすべての決定はカスタムプロパティです。同じセレクターの下で再宣言すれば、すべての箇所に反映されます：

```css
:root[data-skin="surface"] {
  --radius: 1rem;
  --font-sans: "Figtree", system-ui, sans-serif;
}

:root[data-skin="surface"][data-theme="dark"] {
  --surface-base: oklch(18% 0.01 260);
}
```

すべてのトークンは[テーマ](/theme)ページでライブに確認できます。
