---
title: "Skills para agentes"
description: "Instala las skills de SurfaceOne para Claude Code, OpenAI Codex y GitHub Copilot con un solo comando."
order: 11
---

Las skills para agentes son carpetas con un `SKILL.md` que un asistente carga cuando una tarea las necesita. Claude Code, Codex y GitHub Copilot comparten el formato, así que un solo paquete sirve para los tres.

- `surface-one-angular`: crea pantallas con los componentes (configuración, puntos de entrada, selectores `sone-`, tokens, overlays y formularios), con el catálogo completo de componentes.
- `surface-one-theming`: skins, modo claro, oscuro y del sistema, acentos, sobrescritura de tokens y fuentes latin-ext.
- `surface-one-a11y-review`: una lista de comprobación de las WCAG 2.2 AA para pantallas de SurfaceOne.

## Instalación

```bash
npx @surface-one/skills add                 # Claude, Codex and Copilot
npx @surface-one/skills add --agent claude   # only one assistant
npx @surface-one/skills add --global         # user-level folders
```

## Dónde se instalan

- **Claude Code**: `.claude/skills/` (globalmente `~/.claude/skills/`).
- **Codex**: `.agents/skills/` (globalmente `~/.agents/skills/`).
- **GitHub Copilot**: `.agents/skills/` (globalmente `~/.copilot/skills/`).

Después de actualizar SurfaceOne, vuelve a ejecutar el comando con `--force` para refrescar las skills.

::note
Añade también el [servidor MCP](/guide/mcp): las skills usan sus herramientas cuando está disponible.
::
