---
title: "Come contribuire"
description: "Branch, Conventional Commits, pull request e code owner."
order: 12
---

SurfaceOne segue le stesse regole di IndexOne.

## Branch e commit

- I nomi dei branch seguono il formato `<type>/<kebab-slug>`, ad esempio `feat/sone-calendar`.
- Le intestazioni dei commit e i titoli delle PR seguono Conventional Commits: `<type>(<scope>): <subject>`, al massimo 100 caratteri, con l'oggetto in minuscolo.
- Nessuna attribuzione di alcun tipo: niente trailer di co-autore IA né piè di pagina «generated with».

```bash
git switch -c feat/sone-calendar
git commit -m "feat(calendar): add the sone-calendar component"
```

## Pull request

Il corpo della PR è il template del repository: una breve riga per ogni modifica reale, in inglese semplice. Ogni PR richiede l'approvazione di un code owner.

## Aggiungere un componente

- Crea `packages/angular/<name>/` con il componente, `index.ts` e `ng-package.json`.
- Usa il prefisso di selettore `sone-`, OnPush, input basati sui signal e solo token.
- Aggiungi `<name>.stories.ts` e registra il componente nel catalogo della documentazione con una demo.
