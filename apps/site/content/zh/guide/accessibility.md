---
title: "无障碍"
description: "SurfaceOne 如何满足 WCAG 2.2 AA，以及哪些仍需由你的应用负责。"
order: 7
---

SurfaceOne 以 **WCAG 2.2 AA 级**为目标。组件遵循 WAI-ARIA 创作实践，本文档站点的每个页面都在亮色和暗色模式下使用 axe-core 进行测试。

## 组件负责的部分

- 优先使用原生元素——`<button>`、`<select>`、`<input type="checkbox">`——从而天然获得键盘和屏幕阅读器支持。
- 实现 ARIA 模式：展开收起（`aria-expanded`、`aria-controls`）、只有一个 Tab 停靠点并支持方向键的单选组、菜单、可锁定并恢复焦点的对话框，以及带有数值的 `role="progressbar"`。
- 在每个可交互部件上显示可见的焦点环（`--focus-ring`）。
- 遵循 `prefers-reduced-motion`，并确保每套皮肤的文本对比度不低于 4.5:1。

## 应用负责的部分

- 为每个纯图标按钮提供 `aria-label`。
- 为每个表单控件添加标签——使用 `soneFieldLabel` 或 `<label for>`。
- 设置 `<html lang>`，并为每个路由设置有意义的文档标题。
- 播报重要的异步结果，例如使用 toaster 或实时区域。
