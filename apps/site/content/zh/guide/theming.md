---
title: "主题定制"
description: "用三个属性切换皮肤、颜色模式和强调色，并可覆盖任意令牌。"
order: 4
---

`<html>` 上的三个属性驱动整个系统：

- `data-skin` —— `surface`、`linen`、`studio`、`paper`、`minimalist` 或 `neumorphism`。
- `data-theme` —— `light`、`dark` 或 `system`（不设置该属性时同样跟随系统）。
- `data-accent` —— `blue`、`teal`、`green`、`orange` 或 `pink`；不设置该属性时使用皮肤自带的强调色。

```html
<html lang="en" data-skin="surface" data-theme="dark" data-accent="teal">
```

## 避免主题闪烁

在 `index.html` 中用一小段内联脚本，在首次绘制前设置这些属性：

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

## 覆盖令牌

每一项视觉决策都是一个自定义属性。在同一选择器下重新声明它，即可全局生效：

```css
:root[data-skin="surface"] {
  --radius: 1rem;
  --font-sans: "Figtree", system-ui, sans-serif;
}

:root[data-skin="surface"][data-theme="dark"] {
  --surface-base: oklch(18% 0.01 260);
}
```

在[主题](/theme)页面上实时查看所有令牌。
