---
title: "ユーティリティ"
description: "コンポーネントのスタイルシートに含まれる、レイアウトとテキスト用のグローバルなヘルパークラス。"
order: 5
---

`@surface-one/angular/styles.css`（および `@surface-one/vue/styles.css`、`@surface-one/react/styles.css`）には、アプリがコンポーネントごとに同じ flex コンテナやテキストスタイルを書き直さずに済むよう、いくつかのグローバルなヘルパークラスが含まれています。値はすべてトークンです。

## レイアウト

- `.stack` — flex の縦並び。間隔は `--space-3`。
- `.cluster` — 折り返し、縦方向に中央揃えされたチップやボタンの行。間隔は `--space-2`。
- `.row` — 折り返さない中央揃えの行。`.row-between` は両端を離して配置します。間隔は `--space-2`。
- どのクラスにも `data-gap="1"` … `"8"` を付けると `--space-1` … `--space-8` の段階を選べます。

```html
<section class="stack" data-gap="4">
  <header class="row-between">
    <h2 class="truncate">Quarterly planning</h2>
    <button soneBtn variant="outline" size="sm" type="button">Share</button>
  </header>
  <div class="cluster">
    <span soneBadge>Product</span>
    <span soneBadge variant="secondary">Design</span>
  </div>
</section>
```

## テキスト

- `.text-hint` — コントロールや空の状態の下に置く補足の行。セカンダリの文字色、`sm`、標準の行間、マージンなし。
- `.text-caption` — 注記。控えめな文字色、`xs`。
- `.truncate` — 1 行に収めて省略記号で切り詰めます。`min-width: 0` により flex や grid のトラック内で縮められます。
- `.list-reset` — 行頭記号・マージン・パディングのない `<ul>` / `<ol>`。
- `.text-secondary`、`.text-muted`、`.text-success`、`.text-danger`、`.section-label`、`.sr-only` も使えます。

```html
<p class="text-hint">Touch ID unlocks it for this session.</p>
<span class="text-caption">Edited 2 min ago</span>
<ul class="list-reset stack" data-gap="1">
  <li class="truncate">A long title that ends in an ellipsis…</li>
</ul>
```

::note
これらは通常のクラス名です。アプリですでに `.row` や `.stack` を別の用途に使っている場合、そこにもグローバルなルールが適用されます。独自のクラス名を変えるか、設定されるプロパティを考慮してください。
::

## スタイルルール

`@surface-one/stylelint-config` は「トークンのみ」というルールを lint にします。stylelint の組み込みルールだけを使い、`.css`・`.scss` ファイルと `.vue` ファイルの `<style>` ブロックをチェックし、どのメッセージも代わりに使うトークンを示します:

- 生の色は使いません — 16 進数、色名、`rgb()` / `hsl()` / `oklch()` は不可です。`var(--text-primary)` などのテーマトークンを使い、色味にはトークンを使った `color-mix()` を使います。`transparent` と `currentColor` は使えます。
- `gap`・`padding`・`margin`・`border-radius`・`box-shadow`・`font-size`・`letter-spacing` に生の `px` は使いません。`--space-*`・`--radius-*`・`--shadow-*`・`--font-size-*`・`--tracking-*` を使います。`0` は使えます。構造的なサイズ（`width`・`height`・`min-*`・`max-*`・`inset`）はピクセルのままで構いません。
- `z-index` は `--z-*` の階層 — `var(--z-raised)`、`var(--z-dropdown)`、`var(--z-modal)` … — か、その 1 段上下の `calc(var(--z-raised) + 1)` を使います。
- 細線は `var(--border-width-thin) solid` と書き、`1px solid` とは書きません。
- `backdrop-filter` はスキンのスクリム専用です: `blur(var(--scrim-blur))`。
- 時間は `--transition`・`--transition-fast` と `--duration-*` の段階から取り、生の `ms` や `s` は使いません。

```bash
npm install -D stylelint @surface-one/stylelint-config
# or from GitHub Packages, under the same alias as the other packages:
npm install -D stylelint @surface-one/stylelint-config@npm:@monoone-dev/surface-one-stylelint-config
```

```js
// stylelint.config.mjs
export default {
  extends: ["@surface-one/stylelint-config"],
  // Your own token definitions are the one place raw values belong.
  ignoreFiles: ["src/styles/tokens/**"],
};
```

除外するのは独自のトークンを定義するファイルだけにします。生の値が本当に構造的な場合は、その 1 行だけを無効化して理由を書きます — 理由のない無効化や、何も抑止しない無効化もエラーになります:

```css
.knob {
  /* stylelint-disable-next-line declaration-property-unit-disallowed-list -- the 3px halo is part of the glyph */
  box-shadow: 0 0 0 3px var(--surface-base);
}
```
