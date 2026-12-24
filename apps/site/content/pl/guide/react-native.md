---
title: "React Native"
description: "Używaj komponentów SurfaceOne w aplikacji React Native lub Expo, ostylowanych tymi samymi tokenami i skórkami."
order: 3
---

`@surface-one/react-native` przenosi komponenty na iOS i Androida. Używa tych samych nazw `Sone*` i tych samych propsów co pakiet React wszędzie tam, gdzie mają sens na telefonie, z tymi samymi rolami, nazwami i stanami dla czytników ekranu. React Native nie ma CSS, więc każdy token jest rozwiązywany z wyprzedzeniem dla każdej skórki, trybu kolorów i akcentu, a provider przekazuje wartości wszystkim komponentom.

## 1. Zainstaluj pakiety

W aplikacji Expo (SDK 53 lub nowszy):

```bash
npx expo install @surface-one/react-native react-native-svg
```

W czystej aplikacji React Native (0.78 lub nowsza, z New Architecture):

```bash
npm install @surface-one/react-native react-native-svg
```

## 2. Opakuj aplikację w provider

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

- `skin` — `surface`, `linen`, `studio`, `paper`, `minimalist` lub `neumorphism`, importowana z `@surface-one/react-native/skins`. Każda skórka jest osobnym modułem, więc aplikacja dołącza do paczki tylko te skórki, których używa.
- `colorMode` — `light`, `dark` lub `system` (domyślnie; podąża za ustawieniem urządzenia).
- `accent` — `blue`, `teal`, `green`, `orange` lub `pink`; pomiń go, aby użyć akcentu skórki.
- `tokens` nadpisuje pojedyncze wartości, a `messages` tłumaczy wbudowane teksty.

Provider jest opcjonalny: bez niego komponenty renderują się w skórce Minimalist, w trybie jasnym, po angielsku.

## Tokeny we własnych widokach

Każdy token zachowuje swoją nazwę z CSS w camelCase (`--surface-raised` → `surfaceRaised`, `--space-4` → `space4`). Kolory są ciągami znaków, długości liczbami w dp, a cienie ciągami `boxShadow`:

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

## Fonty

Domyślnie komponenty używają fontu platformy. Aby użyć krojów skórki, najpierw je załaduj, a potem ustaw `fonts`:

```tsx
// Load the skin's families first (expo-font, @expo-google-fonts/*), then:
<SurfaceOneProvider skin={surface} fonts="skin">
```

## Czym różni się od wersji webowej

- `onPress` zastępuje `onClick`, a `style` (scalany na końcu) zastępuje `className`.
- Stany wciśnięcia zastępują stany najechania. Obramowanie fokusu pojawia się przy fokusie z klawiatury.
- Dialogi i arkusze są natywnymi modalami: dotknięcie tła lub naciśnięcie przycisku Wstecz na Androidzie je zamyka.
- Tekst dziedziczy po swoim komponencie: ciąg znaków wewnątrz przycisku lub plakietki staje się jego etykietą, a `SoneText` i `SoneIcon` przejmują otaczający kolor i rozmiar.
- Ustawienie ograniczenia ruchu w urządzeniu zatrzymuje spinnery, szkielety i przejścia.

::note
Obsługiwane są formularze, nakładki oraz komponenty prezentacyjne i danych. Rodziny dostępne tylko w webie (sidebar, menu, podpowiedzi, tabele, markdown, flow, czat AI i edytor) nie są. Dla bloków `mermaid` jest `SoneMermaidDiagram`.
::
