---
title: "简介"
description: "SurfaceOne 是什么、基于什么构建，以及各个包如何协同工作。"
order: 1
---

SurfaceOne 是 IndexOne 背后的设计系统，已提取为任何应用都能使用的包。它基于 **shadcn/ui** 的约定构建，通过 **spartan/ui** 的结构移植到 Angular，所有值都来自设计令牌。

## 包

- `@surface-one/tokens` —— 与框架无关的 CSS：令牌、六套亮色与暗色皮肤、强调色以及 latin-ext 字体。
- `@surface-one/angular` —— 组件。每个组件系列都有独立的入口点，例如 `@surface-one/angular/button`。

`@surface-one/vue` 将同样的组件带到 Vue 3 和 Nuxt（配合 `@surface-one/vue/nuxt` 模块），`@surface-one/react` 则带到 React 19 和 Next.js。它们都共享 `@surface-one/tokens`，因此同一主题在所有框架中的外观完全一致。

`@surface-one/react-native` 将它们带到 iOS 和 Android，使用为 React Native 解析好的同一套令牌。参见 [React Native](/guide/react-native)。

## 基于 spartan/ui、shadcn/ui 和 Nuxt UI 构建

- **spartan/ui**（ng-spartan）—— Angular 结构：以指令为先的部件、输入名称和行为。
- **shadcn/ui** —— 视觉核心：变体、尺寸，以及我们的皮肤所基于的样式。
- **Nuxt UI** —— 文档：组件分类、模板、MCP 服务器和智能体技能。

## 原则

- **只用令牌。** 组件使用 `var(--token)`；皮肤只重新声明令牌，从不派生组件的分支。
- **原生优先。** 按钮就是 `<button>`，选择框就是 `<select>`。ARIA 用于弥补原生 HTML 的不足。
- **Signal 与无 Zone。** 独立组件、OnPush、Signal 输入、模型和输出。
- **一层玻璃上的不透明岛屿。** 内容始终位于不透明的表面上；只有应用外框露出绘制的背景，且没有任何模糊——沉静的界面外观，克制的强调色。

## 命名

所有元素选择器都以 `sone-` 开头（`<sone-dialog>`、`<sone-switch>`），所有属性指令都以 `sone` 开头（`button[soneBtn]`、`[soneCard]`）。TypeScript 符号以 `Sone` 开头。

::note
想查看组件的每一种状态？[Storybook](/storybook/) 会通过实时控件渲染每一种状态。
::
