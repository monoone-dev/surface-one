---
title: "Umiejętności agentów"
description: "Zainstaluj umiejętności SurfaceOne dla Claude Code, OpenAI Codex i GitHub Copilot jednym poleceniem."
order: 11
---

Umiejętności agentów to foldery z plikiem `SKILL.md`, które asystent ładuje, gdy zadanie ich wymaga. Claude Code, Codex i GitHub Copilot korzystają z tego samego formatu, więc jeden pakiet obsługuje wszystkie trzy.

- `surface-one-angular` — budowanie ekranów z komponentów: konfiguracja, punkty wejścia, selektory `sone-`, tokeny, nakładki i formularze, wraz z pełnym katalogiem komponentów.
- `surface-one-theming` — skórki, tryb jasny, ciemny i systemowy, akcenty, nadpisywanie tokenów i fonty latin-ext.
- `surface-one-a11y-review` — lista kontrolna WCAG 2.2 AA dla ekranów SurfaceOne.

## Instalacja

```bash
npx @surface-one/skills add                 # Claude, Codex and Copilot
npx @surface-one/skills add --agent claude   # only one assistant
npx @surface-one/skills add --global         # user-level folders
```

## Gdzie trafiają

- **Claude Code** — `.claude/skills/` (globalnie `~/.claude/skills/`).
- **Codex** — `.agents/skills/` (globalnie `~/.agents/skills/`).
- **GitHub Copilot** — `.agents/skills/` (globalnie `~/.copilot/skills/`).

Po aktualizacji SurfaceOne uruchom polecenie ponownie z `--force`, aby odświeżyć umiejętności.

::note
Dodaj też [serwer MCP](/guide/mcp) — umiejętności korzystają z jego narzędzi, gdy jest dostępny.
::
