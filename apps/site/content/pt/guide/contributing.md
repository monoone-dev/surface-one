---
title: "Como contribuir"
description: "Branches, Conventional Commits, pull requests e code owners."
order: 12
---

O SurfaceOne segue as mesmas regras do IndexOne.

## Branches e commits

- Os nomes de branch seguem o formato `<type>/<kebab-slug>`, por exemplo `feat/sone-calendar`.
- Cabeçalhos de commit e títulos de PR seguem os Conventional Commits: `<type>(<scope>): <subject>`, com no máximo 100 caracteres e assunto em minúsculas.
- Nenhum tipo de atribuição — nada de trailers de coautoria de IA ou rodapés “generated with”.

```bash
git switch -c feat/sone-calendar
git commit -m "feat(calendar): add the sone-calendar component"
```

## Pull requests

O corpo do PR é o template do repositório: uma linha curta por mudança real, em inglês simples. Todo PR precisa da aprovação de um code owner.

## Adicionando um componente

- Crie `packages/angular/<name>/` com o componente, `index.ts` e `ng-package.json`.
- Use o prefixo de seletor `sone-`, OnPush, inputs com signals e somente tokens.
- Adicione `<name>.stories.ts` e registre o componente no catálogo da documentação com uma demo.
