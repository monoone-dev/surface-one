---
title: "Markdown & Editor"
description: "Renderize markdown no estilo GitHub como texto formatado e edite-o com barra de ferramentas, pré-visualização ao vivo e visualização dividida. Blocos Mermaid podem ser desenhados como diagramas."
category: editor
order: 107
---

## Uso

::component-demo{name="markdown"}
::

## Código, avisos e realces

Um bloco de código é colorido conforme a linguagem escrita depois da cerca (` ```ts `, ` ```python `, ` ```sql `…). O realçador (highlight.js) vem com o pacote e é carregado na primeira vez que uma página mostra um bloco assim; código em uma linguagem desconhecida fica sem cor. Avisos e realces usam a sintaxe do GitHub e do Obsidian:

```markdown
> [!note] Title
> Kinds: note, tip, important, warning, caution

==highlighted==
```

## Editor ao vivo

Com `live`, o editor mostra o texto como ele será lido enquanto você digita. Ele precisa dos pacotes opcionais do CodeMirror. Para experimentá-lo em um documento inteiro, abra o [template de notas](/templates/editor).

Passe o ponteiro sobre um bloco para ver a sua alça: arraste-a para mover o bloco ou clique nela para o duplicar, eliminar ou mover uma posição. `Alt+↑` e `Alt+↓` movem o bloco onde está o cursor. Escreva `/` numa linha vazia para inserir um título, uma lista, uma tabela ou um bloco de código. Para desativar tudo isto, defina `blockTools` como `false`.

- Títulos, marcadores, caixas de tarefa e citações continuam desenhados quando o cursor chega, então o texto não se move. Backspace no início do texto remove o marcador, e a seta para a esquerda entra no código-fonte dele.
- Negrito, links e outras marcas em linha mostram o código-fonte apenas sob o cursor, nunca durante uma seleção.
- Clique em uma célula de tabela para editá-la no lugar. Tab avança e adiciona uma linha no fim, Enter desce e Escape mostra o código-fonte da tabela.
- ⌘/Ctrl + clique abre um link (somente `http`, `https` e `mailto`).

## Diagramas

Um bloco de código `mermaid` é desenhado como diagrama quando o app entrega seu Mermaid ao SurfaceOne; sem isso continua sendo um bloco de código. Instale o `mermaid` 11.15.0 ou mais recente e adicione o loader uma vez. O Mermaid só é carregado quando há um diagrama na página.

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

São desenhados: fluxogramas, diagramas de sequência, de estados, entidade-relacionamento e de classes, mapas mentais e linhas do tempo. Outros tipos (como `gantt` e gráficos numéricos), conteúdo não permitido e diagramas com erros mostram o código-fonte com uma nota curta.

O código-fonte é tratado como não confiável: o Mermaid roda no modo `strict` sem HTML nos rótulos, diretivas e instruções de estilo são removidas, tudo o que poderia baixar um arquivo é recusado e o desenho é limpo novamente antes de chegar à página. No editor, o diagrama continua sendo código editável e é desenhado na pré-visualização.

O React Native não tem `sone-markdown`: use `SoneMermaidDiagram` para os blocos `mermaid` da sua própria visualização de markdown. O Mermaid precisa de um DOM, então você passa uma tela para ele — no celular, um componente DOM do Expo em volta de `SoneDiagramDomCanvas` (instale `mermaid` e `dompurify`).
