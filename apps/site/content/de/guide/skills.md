---
title: "Agent-Skills"
description: "Installieren Sie die SurfaceOne-Skills für Claude Code, OpenAI Codex und GitHub Copilot mit einem einzigen Befehl."
order: 11
---

Agent-Skills sind Ordner mit einer `SKILL.md`, die ein Assistent lädt, wenn eine Aufgabe sie erfordert. Claude Code, Codex und GitHub Copilot teilen sich das Format, sodass ein Paket alle drei bedient.

- `surface-one-angular` — Bildschirme mit den Komponenten bauen: Einrichtung, Entry Points, `sone-`-Selektoren, Tokens, Overlays und Formulare, mit dem vollständigen Komponentenkatalog.
- `surface-one-theming` — Skins, heller, dunkler und System-Modus, Akzente, Token-Überschreibungen und latin-ext-Schriften.
- `surface-one-a11y-review` — eine WCAG 2.2 AA-Checkliste für SurfaceOne-Bildschirme.

## Installation

```bash
npx @surface-one/skills add                 # Claude, Codex and Copilot
npx @surface-one/skills add --agent claude   # only one assistant
npx @surface-one/skills add --global         # user-level folders
```

## Wo sie landen

- **Claude Code** — `.claude/skills/` (global `~/.claude/skills/`).
- **Codex** — `.agents/skills/` (global `~/.agents/skills/`).
- **GitHub Copilot** — `.agents/skills/` (global `~/.copilot/skills/`).

Führen Sie den Befehl nach einem Upgrade von SurfaceOne erneut mit `--force` aus, um die Skills zu aktualisieren.

::note
Fügen Sie auch den [MCP-Server](/guide/mcp) hinzu — die Skills nutzen seine Tools, wenn er verfügbar ist.
::
