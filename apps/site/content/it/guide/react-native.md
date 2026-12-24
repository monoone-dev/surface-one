---
title: "React Native"
description: "Usa i componenti SurfaceOne in un'app React Native o Expo, con il tema degli stessi token e delle stesse skin."
order: 3
---

`@surface-one/react-native` porta i componenti su iOS e Android. Usa gli stessi nomi `Sone*` e le stesse props del pacchetto React ovunque abbiano senso su un telefono, con gli stessi ruoli, nomi e stati per gli screen reader. React Native non ha CSS, quindi ogni token viene risolto in anticipo per ogni skin, modalità colore e accento, e un provider passa i valori a ogni componente.

## 1. Installa i pacchetti

In un'app Expo (SDK 53 o successivo):

```bash
npx expo install @surface-one/react-native react-native-svg
```

In un'app React Native senza Expo (0.78 o successiva, con la New Architecture):

```bash
npm install @surface-one/react-native react-native-svg
```

## 2. Avvolgi l'app nel provider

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

- `skin`: `surface`, `linen`, `studio`, `paper`, `minimalist` o `neumorphism`, importata da `@surface-one/react-native/skins`. Ogni skin è un modulo a sé, quindi l'app include nel bundle solo le skin che usa.
- `colorMode`: `light`, `dark` o `system` (il valore predefinito, che segue il dispositivo).
- `accent`: `blue`, `teal`, `green`, `orange` o `pink`; omettilo per usare l'accento proprio della skin.
- `tokens` sovrascrive singoli valori e `messages` traduce i testi integrati.

Il provider è facoltativo: senza di esso i componenti vengono resi con Minimalist, in modalità chiara e in inglese.

## Token nelle tue viste

Ogni token mantiene il suo nome CSS in camelCase (`--surface-raised` → `surfaceRaised`, `--space-4` → `space4`). I colori sono stringhe, le lunghezze sono numeri in dp e le ombre sono stringhe `boxShadow`:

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

## Font

Per impostazione predefinita i componenti usano il font della piattaforma. Per usare le famiglie della skin, caricale prima e poi imposta `fonts`:

```tsx
// Load the skin's families first (expo-font, @expo-google-fonts/*), then:
<SurfaceOneProvider skin={surface} fonts="skin">
```

## Cosa cambia rispetto al web

- `onPress` sostituisce `onClick`, e `style` (unito per ultimo) sostituisce `className`.
- Gli stati di pressione sostituiscono quelli di hover. L'anello di focus compare con il focus da tastiera.
- Dialog e sheet sono modali native: toccare lo sfondo o premere il tasto Indietro di Android li chiude.
- Il testo eredita dal suo componente: una stringa dentro un pulsante o un badge diventa la sua etichetta, e `SoneText` e `SoneIcon` prendono il colore e la dimensione circostanti.
- L'impostazione del dispositivo per ridurre il movimento ferma spinner, skeleton e transizioni.

::note
Sono coperti moduli, overlay e componenti di visualizzazione e di dati. Le famiglie solo web (sidebar, menu, tooltip, tabelle, markdown, flow, la chat AI e l'editor) no. Per i blocchi `mermaid` c'è `SoneMermaidDiagram`.
::
