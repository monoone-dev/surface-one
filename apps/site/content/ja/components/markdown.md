---
title: "Markdown & Editor"
description: "GitHub Flavored Markdown を本文として表示し、ツールバー、ライブプレビュー、分割ビューで編集できます。Mermaid ブロックはダイアグラムとして描画できます。"
category: editor
order: 107
---

## 使い方

::component-demo{name="markdown"}
::

## ダイアグラム

アプリが Mermaid を SurfaceOne に渡すと、`mermaid` のコードブロックはダイアグラムとして描画されます。渡さない場合はコードブロックのままです。`mermaid` 11.15.0 以降をインストールし、ローダーを一度追加してください。Mermaid はページにダイアグラムがあるときだけ読み込まれます。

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

描画できるのは、フローチャート、シーケンス図、状態遷移図、ER 図、クラス図、マインドマップ、タイムラインです。その他の種類（`gantt` や数値グラフなど）、許可されていない内容、誤りのある図は、短い説明とともにソースを表示します。

ソースは信頼できないものとして扱います。Mermaid は `strict` モードで動作し、ラベルに HTML は使いません。ディレクティブとスタイル指定は取り除き、ファイルを取得し得る内容は拒否し、描画結果はページに入る前にもう一度無害化します。エディターではダイアグラムは編集可能なコードのままで、プレビューで描画されます。

React Native には `sone-markdown` がありません。独自の Markdown ビューの `mermaid` ブロックには `SoneMermaidDiagram` を使ってください。Mermaid には DOM が必要なため、キャンバスを渡します。端末では `SoneDiagramDomCanvas` を包んだ Expo DOM コンポーネントです（`mermaid` と `dompurify` をインストールしてください）。
