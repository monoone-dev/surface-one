---
title: "Skills de agente"
description: "Instale as skills do SurfaceOne para Claude Code, OpenAI Codex e GitHub Copilot com um único comando."
order: 11
---

Skills de agente são pastas com um `SKILL.md` que o assistente carrega quando uma tarefa precisa delas. Claude Code, Codex e GitHub Copilot compartilham o formato, então um único pacote atende aos três.

- `surface-one-angular` — construir telas com os componentes: configuração, entry points, seletores `sone-`, tokens, overlays e formulários, com o catálogo completo de componentes.
- `surface-one-theming` — skins, modos claro, escuro e sistema, cores de destaque, sobrescrita de tokens e fontes latin-ext.
- `surface-one-a11y-review` — um checklist WCAG 2.2 AA para telas do SurfaceOne.

## Instalação

```bash
npx @surface-one/skills add                 # Claude, Codex and Copilot
npx @surface-one/skills add --agent claude   # only one assistant
npx @surface-one/skills add --global         # user-level folders
```

## Onde elas ficam

- **Claude Code** — `.claude/skills/` (globalmente `~/.claude/skills/`).
- **Codex** — `.agents/skills/` (globalmente `~/.agents/skills/`).
- **GitHub Copilot** — `.agents/skills/` (globalmente `~/.copilot/skills/`).

Depois de atualizar o SurfaceOne, execute o comando novamente com `--force` para atualizar as skills.

::note
Adicione também o [servidor MCP](/guide/mcp) — as skills usam as ferramentas dele quando ele está disponível.
::
