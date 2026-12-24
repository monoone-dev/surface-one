---
title: "エージェントスキル"
description: "Claude Code、OpenAI Codex、GitHub Copilot 向けの SurfaceOne スキルを 1 つのコマンドでインストールします。"
order: 11
---

エージェントスキルは `SKILL.md` を含むフォルダーで、タスクで必要になったときにアシスタントが読み込みます。Claude Code、Codex、GitHub Copilot は同じ形式を共有しているため、1 つのパッケージで 3 つすべてに対応できます。

- `surface-one-angular` — コンポーネントを使って画面を構築します。セットアップ、エントリーポイント、`sone-` セレクター、トークン、オーバーレイ、フォームに加え、完全なコンポーネントカタログを含みます。
- `surface-one-theming` — スキン、ライト・ダーク・システムモード、アクセントカラー、トークンの上書き、latin-ext フォント。
- `surface-one-a11y-review` — SurfaceOne の画面向けの WCAG 2.2 AA チェックリスト。

## インストール

```bash
npx @surface-one/skills add                 # Claude, Codex and Copilot
npx @surface-one/skills add --agent claude   # only one assistant
npx @surface-one/skills add --global         # user-level folders
```

## 配置場所

- **Claude Code** — `.claude/skills/`（グローバルでは `~/.claude/skills/`）。
- **Codex** — `.agents/skills/`（グローバルでは `~/.agents/skills/`）。
- **GitHub Copilot** — `.agents/skills/`（グローバルでは `~/.copilot/skills/`）。

SurfaceOne をアップグレードした後は、`--force` を付けてコマンドを再実行し、スキルを更新してください。

::note
[MCP サーバー](/guide/mcp)も追加してください。サーバーが利用可能な場合、スキルはそのツールを使用します。
::
