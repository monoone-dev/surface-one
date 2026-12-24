---
title: "Serveur MCP"
description: "Donnez à Claude Code, Codex, GitHub Copilot, Cursor et Windsurf un accès direct à la documentation, à l’API et aux tokens de SurfaceOne."
order: 10
---

`@surface-one/angular-mcp` est un serveur Model Context Protocol. Votre assistant IA lui demande l’API exacte d’un composant, un exemple fonctionnel, son code source et ses styles, les guides, les templates d’écrans et les variables de thème — au lieu de deviner. Tout est inclus dans le package : il fonctionne hors ligne et correspond toujours à votre version.

## Claude Code

```bash
claude mcp add surface-one-angular -- npx -y @surface-one/angular-mcp@latest
```

## Codex

```bash
codex mcp add surface-one-angular -- npx -y @surface-one/angular-mcp@latest
```

Ou ajoutez-le à `~/.codex/config.toml` :

```toml
[mcp_servers.surface-one-angular]
command = "npx"
args = ["-y", "@surface-one/angular-mcp@latest"]
```

## VS Code avec GitHub Copilot

Ajoutez `.vscode/mcp.json` à votre projet :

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

## Cursor, Windsurf et Claude Desktop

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

## Outils

- `list_components` — chaque famille de composants avec son point d’entrée et ses sélecteurs.
- `get_component_docs` — description, import, un exemple fonctionnel et l’API complète. Accepte des noms, des slugs, des classes ou des sélecteurs comme `soneBtn`.
- `get_component_source_code` et `get_component_source_styles` — l’implémentation.
- `get_docs` — les pages de guide et les notes de version.
- `get_theme_variables` — les valeurs des tokens pour chaque habillage, en mode clair et sombre.
- `list_templates` et `get_template` — des écrans complets pour démarrer.

## Exemples de demandes

- « Crée une page de paramètres avec SurfaceOne : un interrupteur, une liste déroulante et un bouton d’enregistrement. »
- « Montre-moi l’API de la boîte de dialogue de SurfaceOne. »
- « Quels tokens l’habillage Paper utilise-t-il en mode sombre ? »

::note
Associez le serveur aux [skills d’agent](/guide/skills) : les skills indiquent à votre assistant comment travailler avec SurfaceOne, le serveur lui fournit les faits.
::
