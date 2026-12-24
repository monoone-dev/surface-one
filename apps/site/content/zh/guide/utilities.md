---
title: "工具类"
description: "随组件样式表一起提供的全局布局与文本辅助类。"
order: 5
---

`@surface-one/angular/styles.css`（以及 `@surface-one/vue/styles.css`、`@surface-one/react/styles.css`）包含几个全局辅助类，让应用不必在每个组件里重复编写相同的 flex 容器和文本样式。所有取值都是令牌。

## 布局

- `.stack` — 纵向 flex 排列；间距 `--space-3`。
- `.cluster` — 可换行、垂直居中的标签或按钮行；间距 `--space-2`。
- `.row` — 不换行的居中行；`.row-between` 把两端推开。间距 `--space-2`。
- 在任意一个上加 `data-gap="1"` … `"8"`，即可选用 `--space-1` … `--space-8` 档位。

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

## 文本

- `.text-hint` — 控件或空状态下方的补充说明：次要文字颜色、`sm`、常规行高、无外边距。
- `.text-caption` — 小字注释：弱化的文字颜色、`xs`。
- `.truncate` — 单行显示，超出部分用省略号截断；`min-width: 0` 让它能在 flex 或 grid 轨道中收缩。
- `.list-reset` — 去掉项目符号、外边距和内边距的 `<ul>` / `<ol>`。
- 此外还有 `.text-secondary`、`.text-muted`、`.text-success`、`.text-danger`、`.section-label` 和 `.sr-only`。

```html
<p class="text-hint">Touch ID unlocks it for this session.</p>
<span class="text-caption">Edited 2 min ago</span>
<ul class="list-reset stack" data-gap="1">
  <li class="truncate">A long title that ends in an ellipsis…</li>
</ul>
```

::note
这些都是普通的类名。如果你的应用已经把 `.row` 或 `.stack` 用于其他用途，全局规则同样会作用于那里——请重命名你自己的类，或留意它所设置的属性。
::

## 样式规则

`@surface-one/stylelint-config` 把“只用令牌”的规则变成 lint。它只使用 stylelint 的内置规则，检查 `.css`、`.scss` 文件以及 `.vue` 文件中的 `<style>` 块，每条提示都会给出应改用的令牌：

- 不用原始颜色——不写十六进制、颜色名或 `rgb()` / `hsl()` / `oklch()`。请使用主题令牌，例如 `var(--text-primary)`，或用基于令牌的 `color-mix()` 调出色调；`transparent` 和 `currentColor` 仍可使用。
- `gap`、`padding`、`margin`、`border-radius`、`box-shadow`、`font-size` 和 `letter-spacing` 中不写原始 `px`：请使用 `--space-*`、`--radius-*`、`--shadow-*`、`--font-size-*` 和 `--tracking-*`。`0` 可以使用，结构性尺寸（`width`、`height`、`min-*`、`max-*`、`inset`）保留像素值。
- `z-index` 使用 `--z-*` 层级——`var(--z-raised)`、`var(--z-dropdown)`、`var(--z-modal)` ……——或在某一级上下相差一步：`calc(var(--z-raised) + 1)`。
- 细线写作 `var(--border-width-thin) solid`，而不是 `1px solid`。
- `backdrop-filter` 只用于皮肤的遮罩：`blur(var(--scrim-blur))`。
- 时长来自 `--transition`、`--transition-fast` 和 `--duration-*` 各级，不写原始的 `ms` 或 `s`。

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

只豁免定义你自己令牌的文件。当某个原始值确实是结构性的，只屏蔽那一行并写明原因——没有原因的屏蔽，或没有屏蔽任何问题的屏蔽，同样会报错：

```css
.knob {
  /* stylelint-disable-next-line declaration-property-unit-disallowed-list -- the 3px halo is part of the glyph */
  box-shadow: 0 0 0 3px var(--surface-base);
}
```
