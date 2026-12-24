---
title: "React Native"
description: "Use os componentes do SurfaceOne em um app React Native ou Expo, com o tema dos mesmos tokens e skins."
order: 3
---

`@surface-one/react-native` leva os componentes para iOS e Android. Ele usa os mesmos nomes `Sone*` e as mesmas props do pacote React sempre que fazem sentido em um celular, com os mesmos papéis, nomes e estados para leitores de tela. React Native não tem CSS, então cada token é resolvido com antecedência para cada skin, modo de cor e cor de destaque, e um provider entrega os valores a todos os componentes.

## 1. Instale os pacotes

Em um app Expo (SDK 53 ou mais recente):

```bash
npx expo install @surface-one/react-native react-native-svg
```

Em um app React Native puro (0.78 ou mais recente, com a New Architecture):

```bash
npm install @surface-one/react-native react-native-svg
```

## 2. Envolva o app no provider

```tsx
import { SurfaceOneProvider, SoneButton } from "@surface-one/react-native";
import { surface } from "@surface-one/react-native/skins";

export default function App() {
  return (
    <SurfaceOneProvider skin={surface} colorMode="system" accent="teal">
      <SoneButton onPress={save}>Save</SoneButton>
    </SurfaceOneProvider>
  );
}
```

- `skin` — `surface`, `linen`, `studio`, `paper`, `minimalist` ou `neumorphism`, importada de `@surface-one/react-native/skins`. Cada skin é um módulo próprio, então o app só inclui no bundle as skins que usa.
- `colorMode` — `light`, `dark` ou `system` (o padrão, que segue o dispositivo).
- `accent` — `blue`, `teal`, `green`, `orange` ou `pink`; omita-o para usar a cor de destaque da própria skin.
- `tokens` sobrescreve valores individuais, e `messages` traduz as strings embutidas.

O provider é opcional: sem ele, os componentes são renderizados com Minimalist, no modo claro, em inglês.

## Tokens nas suas próprias views

Cada token mantém seu nome de CSS em camelCase (`--surface-raised` → `surfaceRaised`, `--space-4` → `space4`). Cores são strings, comprimentos são números em dp e sombras são strings de `boxShadow`:

```tsx
import { View } from "react-native";
import { SoneText, useSoneStyles } from "@surface-one/react-native";

function Panel() {
  const s = useSoneStyles(({ tokens: t }) => ({
    box: {
      padding: t.space4,
      borderRadius: t.radiusLg,
      backgroundColor: t.surfaceRaised,
      borderWidth: t.borderWidthThin,
      borderColor: t.border,
    },
  }));
  return (
    <View style={s.box}>
      <SoneText tone="secondary">Every value is a token.</SoneText>
    </View>
  );
}
```

## Fontes

Por padrão, os componentes usam a fonte da plataforma. Para usar as famílias da skin, carregue-as primeiro e depois defina `fonts`:

```tsx
// Load the skin's families first (expo-font, @expo-google-fonts/*), then:
<SurfaceOneProvider skin={surface} fonts="skin">
```

## O que muda em relação à web

- `onPress` substitui `onClick`, e `style` (mesclado por último) substitui `className`.
- Estados de toque substituem estados de hover. O anel de foco aparece com o foco do teclado.
- Diálogos e sheets são modais nativos: tocar no fundo ou pressionar o botão Voltar do Android os fecha.
- O texto herda do seu componente: uma string dentro de um botão ou de um badge vira o seu rótulo, e `SoneText` e `SoneIcon` assumem a cor e o tamanho ao redor.
- A configuração de reduzir movimento do dispositivo para spinners, skeletons e transições.

::note
Formulários, overlays e componentes de exibição e de dados estão cobertos. As famílias exclusivas da web (sidebar, menus, tooltips, tabelas, markdown, flow, o chat de IA e o editor) não estão. Para blocos `mermaid` existe o `SoneMermaidDiagram`.
::
