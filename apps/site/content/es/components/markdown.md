---
title: "Markdown & Editor"
description: "Renderiza markdown con sabor GitHub como texto y edítalo con barra de herramientas, vista previa en directo y vista dividida. Los bloques Mermaid pueden dibujarse como diagramas."
category: editor
order: 107
---

## Uso

::component-demo{name="markdown"}
::

## Código, avisos y resaltados

Un bloque de código se colorea según el lenguaje escrito tras la valla (` ```ts `, ` ```python `, ` ```sql `…). El resaltador (highlight.js) viene con el paquete y se carga la primera vez que una página muestra un bloque así; el código en un lenguaje desconocido se queda sin color. Los avisos y los resaltados usan la sintaxis de GitHub y Obsidian:

```markdown
> [!note] Title
> Kinds: note, tip, important, warning, caution

==highlighted==
```

## Editor en vivo

Con `live`, el editor muestra el texto tal como se leerá mientras escribes. Necesita los paquetes opcionales de CodeMirror. Para probarlo en un documento completo, abre la [plantilla de notas](/templates/editor).

Pasa el puntero sobre un bloque para ver su asa: arrástrala para mover el bloque o haz clic en ella para duplicarlo, eliminarlo o moverlo un lugar. `Alt+↑` y `Alt+↓` mueven el bloque donde está el cursor. Escribe `/` en una línea vacía para insertar un título, una lista, una tabla o un bloque de código. Para desactivar todo esto, pon `blockTools` en `false`.

- Los títulos, viñetas, casillas de tareas y citas siguen dibujados cuando llega el cursor, así que el texto no se mueve. Retroceso al principio del texto quita la marca y la flecha izquierda entra en su código fuente.
- La negrita, los enlaces y las demás marcas en línea muestran su código fuente solo bajo el cursor, nunca mientras seleccionas.
- Haz clic en una celda de una tabla para editarla en su sitio. Tab avanza y añade una fila al final, Intro baja y Escape muestra el código fuente de la tabla.
- ⌘/Ctrl + clic abre un enlace (solo `http`, `https` y `mailto`).

## Diagramas

Un bloque de código `mermaid` se dibuja como diagrama cuando la aplicación entrega su Mermaid a SurfaceOne; sin eso sigue siendo un bloque de código. Instala `mermaid` 11.15.0 o posterior y añade el cargador una vez. Mermaid solo se carga cuando hay un diagrama en la página.

::framework-code

#angular
```ts
// npm install mermaid
import { provideSoneMermaid } from "@surface-one/angular/markdown";

bootstrapApplication(App, {
  providers: [provideSoneMermaid(() => import("mermaid"))],
});
```

#vue
```ts
// npm install mermaid
import { SurfaceOne } from "@surface-one/vue";

app.use(SurfaceOne, { mermaid: () => import("mermaid") });
// or, on its own: provideSoneMermaid(app, () => import("mermaid"))
```

#react
```tsx
// npm install mermaid
import { SurfaceOneProvider } from "@surface-one/react";

const loadMermaid = () => import("mermaid");

<SurfaceOneProvider mermaid={loadMermaid}>{children}</SurfaceOneProvider>;
```

#react-native
```tsx
// DiagramCanvas.tsx — an Expo DOM component
"use dom";
import mermaid from "mermaid";
import type { DOMProps } from "expo/dom";
import {
  SoneDiagramDomCanvas,
  type SoneDiagramCanvasProps,
} from "@surface-one/react-native/diagram-canvas";

export default function DiagramCanvas(
  props: SoneDiagramCanvasProps & { dom?: DOMProps },
) {
  return <SoneDiagramDomCanvas {...props} mermaid={async () => mermaid} />;
}

// In your markdown view, for a code block with the language "mermaid":
<SoneMermaidDiagram
  source={token.text}
  renderCanvas={(props) => (
    <DiagramCanvas {...props} dom={{ matchContents: true }} />
  )}
/>;
```

::

Se dibujan: diagramas de flujo, de secuencia, de estados, de entidad-relación y de clases, mapas mentales y líneas de tiempo. Otros tipos (como `gantt` y gráficos de cifras), el contenido no permitido y los diagramas con errores muestran su código con una nota breve.

El código se trata como no fiable: Mermaid funciona en modo `strict` sin HTML en las etiquetas, se eliminan las directivas y las instrucciones de estilo, se rechaza todo lo que pueda descargar un archivo y el dibujo se limpia de nuevo antes de llegar a la página. En el editor el diagrama sigue siendo código editable y se dibuja en la vista previa.

React Native no tiene `sone-markdown`: usa `SoneMermaidDiagram` para los bloques `mermaid` de tu propia vista de markdown. Mermaid necesita un DOM, así que le pasas un lienzo: en el teléfono, un componente DOM de Expo alrededor de `SoneDiagramDomCanvas` (instala `mermaid` y `dompurify`).
