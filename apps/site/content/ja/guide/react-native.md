---
title: "React Native"
description: "同じトークンとスキンでテーマを適用した SurfaceOne コンポーネントを、React Native や Expo のアプリで使います。"
order: 3
---

`@surface-one/react-native` はコンポーネントを iOS と Android に提供します。スマートフォンで意味をなす限り React パッケージと同じ `Sone*` の名前と props を使い、スクリーンリーダー向けのロール、名前、状態も同じです。React Native には CSS がないため、すべてのトークンはスキン、カラーモード、アクセントごとに事前に解決され、プロバイダーがその値を各コンポーネントに渡します。

## 1. パッケージをインストールする

Expo アプリの場合（SDK 53 以降）：

```bash
npx expo install @surface-one/react-native react-native-svg
```

素の React Native アプリの場合（0.78 以降、New Architecture を有効化）：

```bash
npm install @surface-one/react-native react-native-svg
```

## 2. アプリをプロバイダーで囲む

```tsx
import { SurfaceOneProvider, SoneButton } from "@surface-one/react-native";
import { surface } from "@surface-one/react-native/skins";

export default function App() {
  return (
    <SurfaceOneProvider skin={surface} colorMode="system" accent="teal">
      <SoneButton onPress={save}>Save</SoneButton>
    </SurfaceOneProvider>
  );
}
```

- `skin` — `surface`、`linen`、`studio`、`paper`、`minimalist`、`neumorphism` のいずれかで、`@surface-one/react-native/skins` からインポートします。スキンはそれぞれ独立したモジュールなので、アプリには使うスキンだけがバンドルされます。
- `colorMode` — `light`、`dark`、`system` のいずれか（デフォルトは `system` で、デバイスの設定に従います）。
- `accent` — `blue`、`teal`、`green`、`orange`、`pink` のいずれか。省略するとスキン固有のアクセントカラーを使います。
- `tokens` で個々の値を上書きし、`messages` で組み込みの文字列を翻訳します。

プロバイダーは任意です。プロバイダーがない場合、コンポーネントは Minimalist のライトモード、英語で描画されます。

## 独自のビューでトークンを使う

各トークンは CSS の名前を camelCase にしたものになります（`--surface-raised` → `surfaceRaised`、`--space-4` → `space4`）。色は文字列、長さは dp 単位の数値、影は `boxShadow` の文字列です：

```tsx
import { View } from "react-native";
import { SoneText, useSoneStyles } from "@surface-one/react-native";

function Panel() {
  const s = useSoneStyles(({ tokens: t }) => ({
    box: {
      padding: t.space4,
      borderRadius: t.radiusLg,
      backgroundColor: t.surfaceRaised,
      borderWidth: t.borderWidthThin,
      borderColor: t.border,
    },
  }));
  return (
    <View style={s.box}>
      <SoneText tone="secondary">Every value is a token.</SoneText>
    </View>
  );
}
```

## フォント

デフォルトでは、コンポーネントはプラットフォームのフォントを使います。スキンのフォントファミリーを使うには、先にフォントを読み込んでから `fonts` を設定します：

```tsx
// Load the skin's families first (expo-font, @expo-google-fonts/*), then:
<SurfaceOneProvider skin={surface} fonts="skin">
```

## Web との違い

- `onClick` の代わりに `onPress` を、`className` の代わりに `style`（最後にマージされます）を使います。
- ホバー状態の代わりに押下状態があります。フォーカスリングはキーボードでフォーカスしたときに表示されます。
- ダイアログとシートはネイティブのモーダルです。背景をタップするか、Android の戻るボタンを押すと閉じます。
- テキストは親のコンポーネントを継承します。ボタンやバッジ内の文字列はそのラベルになり、`SoneText` と `SoneIcon` は周囲の色とサイズを引き継ぎます。
- デバイスで動きを減らす設定を有効にすると、スピナー、スケルトン、トランジションが停止します。

::note
フォーム、オーバーレイ、表示系およびデータ系のコンポーネントに対応しています。Web 専用のファミリー（sidebar、メニュー、ツールチップ、テーブル、markdown、flow、AI チャット、エディター）は対象外です。`mermaid` ブロックには `SoneMermaidDiagram` を使えます。
::
