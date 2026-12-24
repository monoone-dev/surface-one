---
title: "Skill per agenti"
description: "Installa le skill di SurfaceOne per Claude Code, OpenAI Codex e GitHub Copilot con un solo comando."
order: 11
---

Le skill per agenti sono cartelle con un `SKILL.md` che un assistente carica quando un'attività ne ha bisogno. Claude Code, Codex e GitHub Copilot condividono lo stesso formato, quindi un solo pacchetto li serve tutti e tre.

- `surface-one-angular`: crea schermate con i componenti (configurazione, entry point, selettori `sone-`, token, overlay e moduli), con il catalogo completo dei componenti.
- `surface-one-theming`: skin, modalità chiara, scura e di sistema, colori d'accento, override dei token e font latin-ext.
- `surface-one-a11y-review`: una checklist WCAG 2.2 AA per le schermate di SurfaceOne.

## Installazione

```bash
npx @surface-one/skills add                 # Claude, Codex and Copilot
npx @surface-one/skills add --agent claude   # only one assistant
npx @surface-one/skills add --global         # user-level folders
```

## Dove vengono installate

- **Claude Code**: `.claude/skills/` (globalmente `~/.claude/skills/`).
- **Codex**: `.agents/skills/` (globalmente `~/.agents/skills/`).
- **GitHub Copilot**: `.agents/skills/` (globalmente `~/.copilot/skills/`).

Dopo l'aggiornamento di SurfaceOne, esegui di nuovo il comando con `--force` per aggiornare le skill.

::note
Aggiungi anche il [server MCP](/guide/mcp): le skill ne usano gli strumenti quando è disponibile.
::
