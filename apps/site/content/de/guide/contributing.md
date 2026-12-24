---
title: "Mitwirken"
description: "Branches, Conventional Commits, Pull Requests und Code Owners."
order: 12
---

Für SurfaceOne gelten dieselben Regeln wie für IndexOne.

## Branches und Commits

- Branch-Namen haben die Form `<type>/<kebab-slug>`, zum Beispiel `feat/sone-calendar`.
- Commit-Header und PR-Titel folgen Conventional Commits: `<type>(<scope>): <subject>`, höchstens 100 Zeichen, Betreff in Kleinbuchstaben.
- Keinerlei Urheberangaben — keine KI-Co-Author-Trailer und keine „generated with“-Fußzeilen.

```bash
git switch -c feat/sone-calendar
git commit -m "feat(calendar): add the sone-calendar component"
```

## Pull Requests

Der PR-Text ist die Vorlage des Repositorys: eine kurze Zeile pro tatsächlicher Änderung, in einfachem Englisch. Jeder PR benötigt die Freigabe eines Code Owners.

## Eine Komponente hinzufügen

- Legen Sie `packages/angular/<name>/` mit der Komponente, `index.ts` und `ng-package.json` an.
- Verwenden Sie ausschließlich das Selektor-Präfix `sone-`, OnPush, Signal-Inputs und Tokens.
- Fügen Sie `<name>.stories.ts` hinzu und registrieren Sie die Komponente mit einer Demo im Dokumentationskatalog.
