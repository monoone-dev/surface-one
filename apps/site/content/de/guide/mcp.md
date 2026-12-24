---
title: "MCP-Server"
description: "Geben Sie Claude Code, Codex, GitHub Copilot, Cursor und Windsurf direkten Zugriff auf die Dokumentation, die API und die Tokens von SurfaceOne."
order: 10
---

`@surface-one/angular-mcp` ist ein Model Context Protocol-Server. Ihr KI-Assistent fragt ihn nach der genauen API einer Komponente, einem funktionierenden Beispiel, ihrem Quellcode und ihren Styles, den Leitfäden, den Bildschirm-Templates und den Theme-Variablen — statt zu raten. Alles ist im Paket enthalten: Es funktioniert offline und passt immer zu Ihrer Version.

## Claude Code

```bash
claude mcp add surface-one-angular -- npx -y @surface-one/angular-mcp@latest
```

## Codex

```bash
codex mcp add surface-one-angular -- npx -y @surface-one/angular-mcp@latest
```

Oder fügen Sie ihn zu `~/.codex/config.toml` hinzu:

```toml
[mcp_servers.surface-one-angular]
command = "npx"
args = ["-y", "@surface-one/angular-mcp@latest"]
```

## VS Code mit GitHub Copilot

Fügen Sie Ihrem Projekt `.vscode/mcp.json` hinzu:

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

## Cursor, Windsurf und Claude Desktop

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

## Tools

- `list_components` — jede Komponentenfamilie mit ihrem Entry Point und ihren Selektoren.
- `get_component_docs` — Beschreibung, Import, ein funktionierendes Beispiel und die vollständige API. Akzeptiert Namen, Slugs, Klassen oder Selektoren wie `soneBtn`.
- `get_component_source_code` und `get_component_source_styles` — die Implementierung.
- `get_docs` — Leitfadenseiten und Release Notes.
- `get_theme_variables` — Token-Werte für jeden Skin in Hell und Dunkel.
- `list_templates` und `get_template` — vollständige Bildschirme als Ausgangspunkt.

## Fragen Sie zum Beispiel

- „Erstelle mit SurfaceOne eine Einstellungsseite: einen Switch, ein Select und einen Speichern-Button.“
- „Zeige mir die API des SurfaceOne-Dialogs.“
- „Welche Tokens verwendet der Paper-Skin im Dunkelmodus?“

::note
Kombinieren Sie den Server mit den [Agent-Skills](/guide/skills): Die Skills sagen Ihrem Assistenten, wie er mit SurfaceOne arbeitet, der Server liefert ihm die Fakten.
::
