---
title: "Serwer MCP"
description: "Daj Claude Code, Codex, GitHub Copilot, Cursor i Windsurf bezpośredni dostęp do dokumentacji, API i tokenów SurfaceOne."
order: 10
---

`@surface-one/angular-mcp` to serwer Model Context Protocol. Twój asystent AI pyta go o dokładne API komponentu, działający przykład, jego kod źródłowy i style, przewodniki, szablony ekranów i zmienne motywu — zamiast zgadywać. Wszystko jest dołączone do pakietu: działa offline i zawsze odpowiada Twojej wersji.

## Claude Code

```bash
claude mcp add surface-one-angular -- npx -y @surface-one/angular-mcp@latest
```

## Codex

```bash
codex mcp add surface-one-angular -- npx -y @surface-one/angular-mcp@latest
```

Lub dodaj go do `~/.codex/config.toml`:

```toml
[mcp_servers.surface-one-angular]
command = "npx"
args = ["-y", "@surface-one/angular-mcp@latest"]
```

## VS Code z GitHub Copilot

Dodaj `.vscode/mcp.json` do swojego projektu:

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

## Cursor, Windsurf i Claude Desktop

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

## Narzędzia

- `list_components` — każda rodzina komponentów wraz z punktem wejścia i selektorami.
- `get_component_docs` — opis, import, działający przykład i pełne API. Przyjmuje nazwy, slugi, klasy lub selektory, np. `soneBtn`.
- `get_component_source_code` i `get_component_source_styles` — implementacja.
- `get_docs` — strony przewodnika i informacje o wydaniach.
- `get_theme_variables` — wartości tokenów dla każdej skórki w trybie jasnym i ciemnym.
- `list_templates` i `get_template` — kompletne ekrany, od których można zacząć.

## Zapytaj na przykład

- „Zbuduj stronę ustawień z SurfaceOne: przełącznik, listę wyboru i przycisk zapisu.”
- „Pokaż mi API okna dialogowego SurfaceOne.”
- „Których tokenów używa skórka Paper w trybie ciemnym?”

::note
Połącz serwer z [umiejętnościami agentów](/guide/skills): umiejętności mówią asystentowi, jak pracować z SurfaceOne, a serwer dostarcza mu faktów.
::
