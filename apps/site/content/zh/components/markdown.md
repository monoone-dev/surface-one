---
title: "Markdown & Editor"
description: "将 GitHub 风格的 Markdown 渲染为正文，并通过工具栏、实时预览和分屏视图进行编辑。Mermaid 代码块可绘制为图表。"
category: editor
order: 107
---

## 用法

::component-demo{name="markdown"}
::

## 图表

当应用把自己的 Mermaid 交给 SurfaceOne 后，`mermaid` 代码块会被绘制为图表；否则仍显示为代码块。请安装 11.15.0 或更高版本的 `mermaid`，并添加一次加载器。只有页面上出现图表时才会加载 Mermaid。

::framework-code

#angular
```ts
// npm install mermaid
import { provideSoneMermaid } from "@surface-one/angular/markdown";

bootstrapApplication(App, {
  providers: [provideSoneMermaid(() => import("mermaid"))],
});
```

#vue
```ts
// npm install mermaid
import { SurfaceOne } from "@surface-one/vue";

app.use(SurfaceOne, { mermaid: () => import("mermaid") });
// or, on its own: provideSoneMermaid(app, () => import("mermaid"))
```

#react
```tsx
// npm install mermaid
import { SurfaceOneProvider } from "@surface-one/react";

const loadMermaid = () => import("mermaid");

<SurfaceOneProvider mermaid={loadMermaid}>{children}</SurfaceOneProvider>;
```

#react-native
```tsx
// DiagramCanvas.tsx — an Expo DOM component
"use dom";
import mermaid from "mermaid";
import type { DOMProps } from "expo/dom";
import {
  SoneDiagramDomCanvas,
  type SoneDiagramCanvasProps,
} from "@surface-one/react-native/diagram-canvas";

export default function DiagramCanvas(
  props: SoneDiagramCanvasProps & { dom?: DOMProps },
) {
  return <SoneDiagramDomCanvas {...props} mermaid={async () => mermaid} />;
}

// In your markdown view, for a code block with the language "mermaid":
<SoneMermaidDiagram
  source={token.text}
  renderCanvas={(props) => (
    <DiagramCanvas {...props} dom={{ matchContents: true }} />
  )}
/>;
```

::

可绘制：流程图、时序图、状态图、实体关系图、类图、思维导图和时间线。其他类型（如 `gantt` 和数值图表）、不允许的内容以及有错误的图表会显示源码并附简短说明。

源码按不可信内容处理：Mermaid 以 `strict` 模式运行，标签中不含 HTML；指令和样式语句会被移除；任何可能加载文件的内容都会被拒绝；绘图在进入页面前还会再次清理。在编辑器中，图表保持为可编辑代码，并在预览中绘制。

React Native 没有 `sone-markdown`：请在自己的 Markdown 视图中用 `SoneMermaidDiagram` 处理 `mermaid` 代码块。Mermaid 需要 DOM，因此要传入一个画布——在手机上是包裹 `SoneDiagramDomCanvas` 的 Expo DOM 组件（需安装 `mermaid` 和 `dompurify`）。
