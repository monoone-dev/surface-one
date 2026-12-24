---
title: "コントリビュート"
description: "ブランチ、Conventional Commits、プルリクエスト、コードオーナー。"
order: 12
---

SurfaceOne は IndexOne と同じルールに従います。

## ブランチとコミット

- ブランチ名は `<type>/<kebab-slug>` の形式です（例：`feat/sone-calendar`）。
- コミットのヘッダーと PR のタイトルは Conventional Commits に従います：`<type>(<scope>): <subject>`。最大 100 文字で、subject は小文字で書きます。
- いかなる形式の帰属表示も付けません。AI の共同作成者トレーラーや「generated with」のフッターも不可です。

```bash
git switch -c feat/sone-calendar
git commit -m "feat(calendar): add the sone-calendar component"
```

## プルリクエスト

PR の本文はリポジトリのテンプレートに従い、実際の変更ごとに短い 1 行を平易な英語で書きます。すべての PR にはコードオーナーの承認が必要です。

## コンポーネントを追加する

- コンポーネント、`index.ts`、`ng-package.json` を含む `packages/angular/<name>/` を作成します。
- `sone-` のセレクタープレフィックス、OnPush、シグナル入力を使い、値はトークンのみを使います。
- `<name>.stories.ts` を追加し、デモとともにドキュメントのカタログにコンポーネントを登録します。
