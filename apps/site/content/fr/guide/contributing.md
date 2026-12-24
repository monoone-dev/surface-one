---
title: "Contribuer"
description: "Branches, Conventional Commits, pull requests et code owners."
order: 12
---

SurfaceOne suit les mêmes règles qu’IndexOne.

## Branches et commits

- Les noms de branche suivent le format `<type>/<kebab-slug>`, par exemple `feat/sone-calendar`.
- Les en-têtes de commit et les titres de PR suivent les Conventional Commits : `<type>(<scope>): <subject>`, 100 caractères au maximum, sujet en minuscules.
- Aucune attribution d’aucune sorte — ni trailer de co-auteur IA, ni pied de page « generated with ».

```bash
git switch -c feat/sone-calendar
git commit -m "feat(calendar): add the sone-calendar component"
```

## Pull requests

Le corps de la PR reprend le modèle du dépôt : une ligne courte par changement réel, en anglais simple. Chaque PR doit être approuvée par un code owner.

## Ajouter un composant

- Créez `packages/angular/<name>/` avec le composant, `index.ts` et `ng-package.json`.
- Utilisez le préfixe de sélecteur `sone-`, OnPush, des inputs à base de signals et uniquement des tokens.
- Ajoutez `<name>.stories.ts` et inscrivez le composant dans le catalogue de la documentation avec une démo.
