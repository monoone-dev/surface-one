---
title: "Markdown & Editor"
description: "GitHub Flavored Markdown を本文として表示し、ツールバー、ライブプレビュー、分割ビューで編集できます。Mermaid ブロックはダイアグラムとして描画できます。"
category: editor
order: 107
---

## 使い方

::component-demo{name="markdown"}
::

## コード、コールアウト、ハイライト

コードブロックは、フェンスの後に書いた言語（` ```ts `、` ```python `、` ```sql ` など）に応じて色付けされます。ハイライター（highlight.js）はパッケージに含まれ、該当するブロックがページに初めて表示されたときに読み込まれます。不明な言語のコードは色なしのままです。コールアウトとハイライトは GitHub と Obsidian の記法に従います：

```markdown
> [!note] Title
> Kinds: note, tip, important, warning, caution

==highlighted==
```

## ライブエディター

`live` を指定すると、エディターは入力中のテキストを仕上がりの見た目で表示します。オプションの CodeMirror パッケージが必要です。文書全体で試すには、[ノートのテンプレート](/templates/editor)を開いてください。

ブロックにポインターを合わせるとハンドルが表示されます。ドラッグするとブロックを移動でき、クリックすると複製、削除、1 つ分の移動ができます。`Alt+↑` と `Alt+↓` は、カーソルのあるブロックを移動します。空の行で `/` を入力すると、見出し、リスト、表、コードブロックを挿入できます。`blockTools` を `false` にすると、これらをすべて無効にできます。

- 見出し、箇条書き記号、タスクのチェックボックス、引用は、カーソルが来ても描画されたままなので、テキストは動きません。テキストの先頭で Backspace を押すと記号が消え、左矢印キーでそのソースに入れます。
- 太字やリンクなどのインライン記法は、カーソルの位置でのみソースを表示し、選択中は表示しません。
- 表のセルをクリックすると、その場で編集できます。Tab で次へ進み、末尾では行を追加します。Enter で下へ移動し、Escape で表のソースを表示します。
- ⌘/Ctrl + クリックでリンクを開きます（`http`、`https`、`mailto` のみ）。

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
