---
title: "Acessibilidade"
description: "Como o SurfaceOne atende ao WCAG 2.2 AA e o que ainda é responsabilidade do seu app."
order: 7
---

O SurfaceOne busca o **nível AA do WCAG 2.2**. Os componentes seguem as WAI-ARIA Authoring Practices, e este site de documentação é testado com axe-core em todas as páginas, nos modos claro e escuro.

## O que os componentes fazem

- Usam elementos nativos primeiro — `<button>`, `<select>`, `<input type="checkbox">` — para que o suporte a teclado e leitores de tela venha de graça.
- Implementam os padrões ARIA: disclosure (`aria-expanded`, `aria-controls`), grupos de rádio com uma única parada de tabulação e setas, menus, diálogos que prendem e restauram o foco, `role="progressbar"` com valores.
- Exibem um anel de foco visível em toda parte interativa (`--focus-ring`).
- Respeitam `prefers-reduced-motion` e mantêm o contraste do texto em 4,5:1 ou mais em todas as skins.

## O que é responsabilidade do seu app

- Dar um `aria-label` a todo botão só com ícone.
- Rotular todo controle de formulário — use `soneFieldLabel` ou um `<label for>`.
- Definir `<html lang>` e um título de documento significativo para cada rota.
- Anunciar os resultados assíncronos relevantes, por exemplo com o toaster ou uma live region.
