---
title: "Agent skills"
description: "Install the SurfaceOne skills for Claude Code, OpenAI Codex and GitHub Copilot with one command."
order: 11
---

Agent skills are folders with a `SKILL.md` that an assistant loads when a task needs them. Claude Code, Codex and GitHub Copilot share the format, so one package serves all three.

- `surface-one-angular` — build screens with the components: setup, entry points, `sone-` selectors, tokens, overlays and forms, with the full component catalogue.
- `surface-one-theming` — skins, light, dark and system mode, accents, token overrides and latin-ext fonts.
- `surface-one-a11y-review` — a WCAG 2.2 AA checklist for SurfaceOne screens.

## Install

```bash
npx @surface-one/skills add                 # Claude, Codex and Copilot
npx @surface-one/skills add --agent claude   # only one assistant
npx @surface-one/skills add --global         # user-level folders
```

## Where they go

- **Claude Code** — `.claude/skills/` (globally `~/.claude/skills/`).
- **Codex** — `.agents/skills/` (globally `~/.agents/skills/`).
- **GitHub Copilot** — `.agents/skills/` (globally `~/.copilot/skills/`).

Run the command again with `--force` after upgrading SurfaceOne to refresh the skills.

::note
Add the [MCP server](/guide/mcp) too — the skills use its tools when it is available.
::
