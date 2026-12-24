---
title: "Cómo contribuir"
description: "Ramas, Conventional Commits, pull requests y code owners."
order: 12
---

SurfaceOne sigue las mismas reglas que IndexOne.

## Ramas y commits

- Los nombres de rama siguen el formato `<type>/<kebab-slug>`, por ejemplo `feat/sone-calendar`.
- Los encabezados de commit y los títulos de PR siguen Conventional Commits: `<type>(<scope>): <subject>`, con un máximo de 100 caracteres y el asunto en minúsculas.
- Sin atribuciones de ningún tipo: nada de líneas de coautoría de IA ni pies del tipo «generated with».

```bash
git switch -c feat/sone-calendar
git commit -m "feat(calendar): add the sone-calendar component"
```

## Pull requests

El cuerpo de la PR es la plantilla del repositorio: una línea breve por cada cambio real, en inglés sencillo. Toda PR necesita la aprobación de un code owner.

## Añadir un componente

- Crea `packages/angular/<name>/` con el componente, `index.ts` y `ng-package.json`.
- Usa el prefijo de selector `sone-`, OnPush, inputs con signals y solo tokens.
- Añade `<name>.stories.ts` y registra el componente en el catálogo de la documentación con una demo.
