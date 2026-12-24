---
title: "React Native"
description: "Usa los componentes de SurfaceOne en una aplicación de React Native o Expo, con el tema de los mismos tokens y skins."
order: 3
---

`@surface-one/react-native` lleva los componentes a iOS y Android. Usa los mismos nombres `Sone*` y las mismas props que el paquete de React siempre que tengan sentido en un teléfono, con los mismos roles, nombres y estados para los lectores de pantalla. React Native no tiene CSS, así que cada token se resuelve de antemano para cada skin, modo de color y acento, y un provider entrega los valores a todos los componentes.

## 1. Instala los paquetes

En una aplicación de Expo (SDK 53 o posterior):

```bash
npx expo install @surface-one/react-native react-native-svg
```

En una aplicación de React Native sin Expo (0.78 o posterior, con la New Architecture):

```bash
npm install @surface-one/react-native react-native-svg
```

## 2. Envuelve la aplicación en el provider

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

- `skin`: `surface`, `linen`, `studio`, `paper`, `minimalist` o `neumorphism`, importado de `@surface-one/react-native/skins`. Cada skin es su propio módulo, así que la aplicación solo empaqueta los skins que usa.
- `colorMode`: `light`, `dark` o `system` (el valor por defecto, que sigue al dispositivo).
- `accent`: `blue`, `teal`, `green`, `orange` o `pink`; omítelo para usar el acento propio del skin.
- `tokens` sobrescribe valores sueltos y `messages` traduce los textos integrados.

El provider es opcional: sin él, los componentes se muestran con Minimalist, en modo claro y en inglés.

## Tokens en tus propias vistas

Cada token conserva su nombre de CSS en camelCase (`--surface-raised` → `surfaceRaised`, `--space-4` → `space4`). Los colores son strings, las longitudes son números en dp y las sombras son strings de `boxShadow`:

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

## Fuentes

Por defecto, los componentes usan la fuente de la plataforma. Para usar las familias del skin, cárgalas primero y luego define `fonts`:

```tsx
// Load the skin's families first (expo-font, @expo-google-fonts/*), then:
<SurfaceOneProvider skin={surface} fonts="skin">
```

## Qué cambia respecto a la web

- `onPress` sustituye a `onClick`, y `style` (que se combina al final) sustituye a `className`.
- Los estados de pulsación sustituyen a los de hover. El anillo de foco aparece con el foco del teclado.
- Los diálogos y las hojas son modales nativos: tocar el fondo o pulsar el botón Atrás de Android los cierra.
- El texto hereda de su componente: un string dentro de un botón o un badge se convierte en su etiqueta, y `SoneText` y `SoneIcon` toman el color y el tamaño del entorno.
- El ajuste de reducir movimiento del dispositivo detiene los spinners, los skeletons y las transiciones.

::note
Se cubren los formularios, las superposiciones y los componentes de visualización y de datos. Las familias exclusivas de la web (sidebar, menús, tooltips, tablas, markdown, flow, el chat de IA y el editor) no. Para los bloques `mermaid` está `SoneMermaidDiagram`.
::
