---
title: "Server MCP"
description: "Offri a Claude Code, Codex, GitHub Copilot, Cursor e Windsurf l'accesso diretto a documentazione, API e token di SurfaceOne."
order: 10
---

`@surface-one/angular-mcp` è un server Model Context Protocol. Il tuo assistente IA gli chiede l'API esatta di un componente, un esempio funzionante, il codice sorgente e gli stili, le guide, i template delle schermate e le variabili del tema, invece di tirare a indovinare. Tutto è incluso nel pacchetto: funziona offline e corrisponde sempre alla tua versione.

## Claude Code

```bash
claude mcp add surface-one-angular -- npx -y @surface-one/angular-mcp@latest
```

## Codex

```bash
codex mcp add surface-one-angular -- npx -y @surface-one/angular-mcp@latest
```

Oppure aggiungilo a `~/.codex/config.toml`:

```toml
[mcp_servers.surface-one-angular]
command = "npx"
args = ["-y", "@surface-one/angular-mcp@latest"]
```

## VS Code con GitHub Copilot

Aggiungi `.vscode/mcp.json` al tuo progetto:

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

## Cursor, Windsurf e Claude Desktop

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

## Strumenti

- `list_components`: ogni famiglia di componenti con il relativo entry point e i selettori.
- `get_component_docs`: descrizione, import, un esempio funzionante e l'API completa. Accetta nomi, slug, classi o selettori come `soneBtn`.
- `get_component_source_code` e `get_component_source_styles`: l'implementazione.
- `get_docs`: pagine delle guide e note di rilascio.
- `get_theme_variables`: i valori dei token per ogni skin in modalità chiara e scura.
- `list_templates` e `get_template`: schermate complete da cui partire.

## Prova a chiedere

- «Crea una pagina di impostazioni con SurfaceOne: uno switch, un menu di selezione e un pulsante di salvataggio.»
- «Mostrami l'API del dialog di SurfaceOne.»
- «Quali token usa la skin Paper in modalità scura?»

::note
Abbina il server alle [skill per agenti](/guide/skills): le skill spiegano al tuo assistente come lavorare con SurfaceOne, il server gli fornisce i dati.
::
