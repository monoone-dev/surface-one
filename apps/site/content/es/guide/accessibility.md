---
title: "Accesibilidad"
description: "Cómo cumple SurfaceOne las WCAG 2.2 AA y de qué sigue encargándose tu app."
order: 7
---

SurfaceOne tiene como objetivo el **nivel AA de las WCAG 2.2**. Los componentes siguen las WAI-ARIA Authoring Practices, y este sitio de documentación se prueba con axe-core en cada página, en modo claro y oscuro.

## Qué hacen los componentes

- Usan primero elementos nativos —`<button>`, `<select>`, `<input type="checkbox">`— para que la compatibilidad con teclado y lectores de pantalla venga de serie.
- Implementan los patrones ARIA: revelación (`aria-expanded`, `aria-controls`), grupos de opciones con una sola parada de tabulación y teclas de flecha, menús, diálogos que atrapan y restauran el foco, y `role="progressbar"` con valores.
- Muestran un anillo de foco visible en cada parte interactiva (`--focus-ring`).
- Respetan `prefers-reduced-motion` y mantienen un contraste de texto de 4,5:1 o superior en todos los skins.

## De qué se encarga tu app

- Asigna un `aria-label` a cada botón que solo tenga icono.
- Etiqueta cada control de formulario: usa `soneFieldLabel` o un `<label for>`.
- Define `<html lang>` y un título de documento significativo para cada ruta.
- Anuncia los resultados asíncronos relevantes, por ejemplo con el toaster o una región live.
