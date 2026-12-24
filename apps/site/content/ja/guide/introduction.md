---
title: "はじめに"
description: "SurfaceOne とは何か、何をベースにしているか、各パッケージがどう組み合わさるか。"
order: 1
---

SurfaceOne は IndexOne を支えるデザインシステムを、どんなアプリでも使えるパッケージとして切り出したものです。**shadcn/ui** の規約に基づき、**spartan/ui** の構造を通じて Angular に移植されており、すべての値をデザイントークンから読み取ります。

## パッケージ

- `@surface-one/tokens` — フレームワーク非依存の CSS。トークン、ライトとダークの 6 つのスキン、アクセントカラー、latin-ext フォントを含みます。
- `@surface-one/angular` — コンポーネント。各コンポーネントファミリーは `@surface-one/angular/button` のように独立したエントリーポイントです。

`@surface-one/vue` は同じコンポーネントを Vue 3 と Nuxt（`@surface-one/vue/nuxt` モジュール付き）に、`@surface-one/react` は React 19 と Next.js に提供します。いずれも `@surface-one/tokens` を共有するため、どのフレームワークでもテーマの見た目はまったく同じになります。

`@surface-one/react-native` はそれらを iOS と Android に提供し、同じトークンを React Native 向けに解決して使います。詳しくは [React Native](/guide/react-native) を参照してください。

## spartan/ui、shadcn/ui、Nuxt UI をベースに構築

- **spartan/ui**（ng-spartan）— Angular の構造。ディレクティブ中心のパーツ、入力名、振る舞いです。
- **shadcn/ui** — ビジュアルの中核。バリアント、サイズ、そしてスキンの土台となるスタイルです。
- **Nuxt UI** — ドキュメント。コンポーネントのカテゴリ、テンプレート、MCP サーバー、エージェントスキルです。

## 原則

- **トークンのみ。** コンポーネントは `var(--token)` を使います。スキンはトークンを再宣言するだけで、コンポーネントをフォークすることはありません。
- **ネイティブ優先。** ボタンは `<button>`、セレクトは `<select>` です。ネイティブ HTML で足りない部分を ARIA で補います。
- **シグナルとゾーンレス。** スタンドアロンコンポーネント、OnPush、シグナル入力、モデル、出力。
- **1 枚のガラスに浮かぶ不透明なアイランド。** コンテンツは常に不透明なサーフェスの上に置かれ、描かれた背景が見えるのはアプリの外枠だけで、ぼかしは使いません。控えめなアクセントカラーを添えた落ち着いた UI です。

## 命名規則

要素セレクターはすべて `sone-` で始まり（`<sone-dialog>`、`<sone-switch>`）、属性ディレクティブはすべて `sone` で始まります（`button[soneBtn]`、`[soneCard]`）。TypeScript のシンボルは `Sone` で始まります。

::note
コンポーネントのあらゆる状態を試してみたいですか？ [Storybook](/storybook/) では、それぞれの状態をライブコントロール付きで表示できます。
::
