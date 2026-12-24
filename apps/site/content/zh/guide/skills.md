---
title: "智能体技能"
description: "用一条命令为 Claude Code、OpenAI Codex 和 GitHub Copilot 安装 SurfaceOne 技能。"
order: 11
---

智能体技能是包含 `SKILL.md` 的文件夹，助手会在任务需要时加载它们。Claude Code、Codex 和 GitHub Copilot 使用相同的格式，因此一个包即可同时服务这三者。

- `surface-one-angular` —— 使用组件构建页面：设置、入口点、`sone-` 选择器、令牌、浮层和表单，并附带完整的组件目录。
- `surface-one-theming` —— 皮肤、亮色、暗色和跟随系统模式、强调色、令牌覆盖以及 latin-ext 字体。
- `surface-one-a11y-review` —— 适用于 SurfaceOne 页面的 WCAG 2.2 AA 检查清单。

## 安装

```bash
npx @surface-one/skills add                 # Claude, Codex and Copilot
npx @surface-one/skills add --agent claude   # only one assistant
npx @surface-one/skills add --global         # user-level folders
```

## 安装位置

- **Claude Code** —— `.claude/skills/`（全局为 `~/.claude/skills/`）。
- **Codex** —— `.agents/skills/`（全局为 `~/.agents/skills/`）。
- **GitHub Copilot** —— `.agents/skills/`（全局为 `~/.copilot/skills/`）。

升级 SurfaceOne 后，使用 `--force` 再次运行该命令即可刷新技能。

::note
同时添加 [MCP 服务器](/guide/mcp)——技能会在其可用时使用它的工具。
::
