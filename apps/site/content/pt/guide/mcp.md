---
title: "Servidor MCP"
description: "Dê ao Claude Code, Codex, GitHub Copilot, Cursor e Windsurf acesso direto à documentação, à API e aos tokens do SurfaceOne."
order: 10
---

`@surface-one/angular-mcp` é um servidor Model Context Protocol. Seu assistente de IA pede a ele a API exata de um componente, um exemplo funcional, o código-fonte e os estilos, os guias, os templates de telas e as variáveis de tema — em vez de adivinhar. Tudo vem incluído no pacote: funciona offline e sempre corresponde à sua versão.

## Claude Code

```bash
claude mcp add surface-one-angular -- npx -y @surface-one/angular-mcp@latest
```

## Codex

```bash
codex mcp add surface-one-angular -- npx -y @surface-one/angular-mcp@latest
```

Ou adicione-o ao `~/.codex/config.toml`:

```toml
[mcp_servers.surface-one-angular]
command = "npx"
args = ["-y", "@surface-one/angular-mcp@latest"]
```

## VS Code com GitHub Copilot

Adicione `.vscode/mcp.json` ao seu projeto:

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

## Ferramentas

- `list_components` — todas as famílias de componentes com seu entry point e seletores.
- `get_component_docs` — descrição, import, um exemplo funcional e a API completa. Aceita nomes, slugs, classes ou seletores como `soneBtn`.
- `get_component_source_code` e `get_component_source_styles` — a implementação.
- `get_docs` — páginas de guia e notas de versão.
- `get_theme_variables` — valores dos tokens de cada skin nos modos claro e escuro.
- `list_templates` e `get_template` — telas completas para começar.

## Experimente pedir

- “Crie uma página de configurações com SurfaceOne: um switch, um select e um botão de salvar.”
- “Mostre a API do dialog do SurfaceOne.”
- “Quais tokens a skin Paper usa no modo escuro?”

::note
Combine o servidor com as [skills de agente](/guide/skills): as skills dizem ao seu assistente como trabalhar com o SurfaceOne, e o servidor fornece os fatos.
::
