---
title: "React Native"
description: "Die SurfaceOne-Komponenten in einer React-Native- oder Expo-App verwenden, gestaltet mit denselben Tokens und Skins."
order: 3
---

`@surface-one/react-native` bringt die Komponenten zu iOS und Android. Es verwendet dieselben `Sone*`-Namen und dieselben Props wie das React-Paket, wo immer sie auf einem Smartphone sinnvoll sind, mit denselben Rollen, Namen und Zuständen für Screenreader. React Native kennt kein CSS, daher wird jedes Token vorab für jeden Skin, Farbmodus und Akzent aufgelöst, und ein Provider reicht die Werte an jede Komponente weiter.

## 1. Pakete installieren

In einer Expo-App (SDK 53 oder neuer):

```bash
npx expo install @surface-one/react-native react-native-svg
```

In einer reinen React-Native-App (0.78 oder neuer, mit der New Architecture):

```bash
npm install @surface-one/react-native react-native-svg
```

## 2. Die App in den Provider einbetten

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

- `skin` — `surface`, `linen`, `studio`, `paper`, `minimalist` oder `neumorphism`, importiert aus `@surface-one/react-native/skins`. Jeder Skin ist ein eigenes Modul, sodass die App nur die Skins bündelt, die sie verwendet.
- `colorMode` — `light`, `dark` oder `system` (der Standard, der dem Gerät folgt).
- `accent` — `blue`, `teal`, `green`, `orange` oder `pink`; lassen Sie es weg, um den Akzent des Skins zu verwenden.
- `tokens` überschreibt einzelne Werte, und `messages` übersetzt die eingebauten Texte.

Der Provider ist optional: Ohne ihn rendern die Komponenten Minimalist, hell, auf Englisch.

## Tokens in eigenen Views

Jedes Token behält seinen CSS-Namen in camelCase (`--surface-raised` → `surfaceRaised`, `--space-4` → `space4`). Farben sind Strings, Längen sind Zahlen in dp, und Schatten sind `boxShadow`-Strings:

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

## Schriften

Standardmäßig verwenden die Komponenten die Schrift der Plattform. Um die Schriftfamilien des Skins zu nutzen, laden Sie sie zuerst und setzen Sie dann `fonts`:

```tsx
// Load the skin's families first (expo-font, @expo-google-fonts/*), then:
<SurfaceOneProvider skin={surface} fonts="skin">
```

## Was sich vom Web unterscheidet

- `onPress` ersetzt `onClick`, und `style` (zuletzt zusammengeführt) ersetzt `className`.
- Pressed-Zustände ersetzen Hover-Zustände. Der Fokusring erscheint bei Tastaturfokus.
- Dialoge und Sheets sind native Modals: Ein Tippen auf den Hintergrund oder die Zurück-Taste von Android schließt sie.
- Text erbt von seiner Komponente: Ein String in einem Button oder Badge wird zu dessen Beschriftung, und `SoneText` und `SoneIcon` übernehmen die umgebende Farbe und Größe.
- Die Geräteeinstellung „Bewegung reduzieren“ stoppt Spinner, Skeletons und Übergänge.

::note
Formulare, Overlays, Anzeige- und Datenkomponenten sind abgedeckt. Die reinen Web-Familien (Sidebar, Menüs, Tooltips, Tabellen, Markdown, Flow, der KI-Chat und der Editor) nicht. Für `mermaid`-Blöcke gibt es `SoneMermaidDiagram`.
::
