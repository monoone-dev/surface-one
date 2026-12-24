---
title: "Skills d’agent"
description: "Installez les skills SurfaceOne pour Claude Code, OpenAI Codex et GitHub Copilot en une seule commande."
order: 11
---

Les skills d’agent sont des dossiers contenant un `SKILL.md` qu’un assistant charge lorsqu’une tâche en a besoin. Claude Code, Codex et GitHub Copilot partagent ce format : un seul package sert donc les trois.

- `surface-one-angular` — construire des écrans avec les composants : configuration, points d’entrée, sélecteurs `sone-`, tokens, overlays et formulaires, avec le catalogue complet des composants.
- `surface-one-theming` — habillages, modes clair, sombre et système, accents, surcharges de tokens et polices latin-ext.
- `surface-one-a11y-review` — une checklist WCAG 2.2 AA pour les écrans SurfaceOne.

## Installation

```bash
npx @surface-one/skills add                 # Claude, Codex and Copilot
npx @surface-one/skills add --agent claude   # only one assistant
npx @surface-one/skills add --global         # user-level folders
```

## Où elles sont installées

- **Claude Code** — `.claude/skills/` (globalement `~/.claude/skills/`).
- **Codex** — `.agents/skills/` (globalement `~/.agents/skills/`).
- **GitHub Copilot** — `.agents/skills/` (globalement `~/.copilot/skills/`).

Après une mise à jour de SurfaceOne, relancez la commande avec `--force` pour actualiser les skills.

::note
Ajoutez aussi le [serveur MCP](/guide/mcp) — les skills utilisent ses outils lorsqu’il est disponible.
::
