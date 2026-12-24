---
title: "Servidor MCP"
description: "Da a Claude Code, Codex, GitHub Copilot, Cursor y Windsurf acceso directo a la documentación, la API y los tokens de SurfaceOne."
order: 10
---

`@surface-one/angular-mcp` es un servidor Model Context Protocol. Tu asistente de IA le pide la API exacta de un componente, un ejemplo que funciona, su código fuente y sus estilos, las guías, las plantillas de pantalla y las variables del tema, en lugar de adivinarlos. Todo va incluido en el paquete: funciona sin conexión y siempre coincide con tu versión.

## Claude Code

```bash
claude mcp add surface-one-angular -- npx -y @surface-one/angular-mcp@latest
```

## Codex

```bash
codex mcp add surface-one-angular -- npx -y @surface-one/angular-mcp@latest
```

O añádelo a `~/.codex/config.toml`:

```toml
[mcp_servers.surface-one-angular]
command = "npx"
args = ["-y", "@surface-one/angular-mcp@latest"]
```

## VS Code con GitHub Copilot

Añade `.vscode/mcp.json` a tu proyecto:

```json
{
  "servers": {
    "surface-one-angular": {
      "command": "npx",
      "args": ["-y", "@surface-one/angular-mcp@latest"]
    }
  }
}
```

## Cursor, Windsurf y Claude Desktop

```json
{
  "mcpServers": {
    "surface-one-angular": {
      "command": "npx",
      "args": ["-y", "@surface-one/angular-mcp@latest"]
    }
  }
}
```

## Herramientas

- `list_components`: todas las familias de componentes con su punto de entrada y sus selectores.
- `get_component_docs`: descripción, importación, un ejemplo que funciona y la API completa. Acepta nombres, slugs, clases o selectores como `soneBtn`.
- `get_component_source_code` y `get_component_source_styles`: la implementación.
- `get_docs`: páginas de guía y notas de la versión.
- `get_theme_variables`: los valores de los tokens de cada skin en modo claro y oscuro.
- `list_templates` y `get_template`: pantallas completas para empezar.

## Prueba a pedir

- «Crea una página de ajustes con SurfaceOne: un interruptor, un selector y un botón de guardar.»
- «Muéstrame la API del diálogo de SurfaceOne.»
- «¿Qué tokens usa el skin Paper en modo oscuro?»

::note
Combina el servidor con las [skills para agentes](/guide/skills): las skills le indican a tu asistente cómo trabajar con SurfaceOne y el servidor le da los datos.
::
