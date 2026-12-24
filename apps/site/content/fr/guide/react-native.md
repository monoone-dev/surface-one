---
title: "React Native"
description: "Utilisez les composants SurfaceOne dans une application React Native ou Expo, habillés par les mêmes tokens et les mêmes habillages."
order: 3
---

`@surface-one/react-native` apporte les composants à iOS et Android. Il reprend les mêmes noms `Sone*` et les mêmes props que le package React partout où ils ont un sens sur un téléphone, avec les mêmes rôles, noms et états pour les lecteurs d’écran. React Native n’a pas de CSS : chaque token est donc résolu à l’avance pour chaque habillage, mode de couleur et accent, et un provider transmet les valeurs à chaque composant.

## 1. Installer les packages

Dans une application Expo (SDK 53 ou plus récent) :

```bash
npx expo install @surface-one/react-native react-native-svg
```

Dans une application React Native nue (0.78 ou plus récente, avec la New Architecture) :

```bash
npm install @surface-one/react-native react-native-svg
```

## 2. Envelopper l’application dans le provider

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

- `skin` — `surface`, `linen`, `studio`, `paper`, `minimalist` ou `neumorphism`, importé depuis `@surface-one/react-native/skins`. Chaque habillage est un module distinct : l’application n’embarque que ceux qu’elle utilise.
- `colorMode` — `light`, `dark` ou `system` (la valeur par défaut, qui suit l’appareil).
- `accent` — `blue`, `teal`, `green`, `orange` ou `pink` ; omettez-le pour utiliser l’accent propre à l’habillage.
- `tokens` redéfinit des valeurs isolées, et `messages` traduit les chaînes intégrées.

Le provider est facultatif : sans lui, les composants s’affichent avec Minimalist, en mode clair et en anglais.

## Les tokens dans vos propres vues

Chaque token garde son nom CSS en camelCase (`--surface-raised` → `surfaceRaised`, `--space-4` → `space4`). Les couleurs sont des chaînes, les longueurs des nombres en dp et les ombres des chaînes `boxShadow` :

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

## Polices

Par défaut, les composants utilisent la police de la plateforme. Pour utiliser les familles de l’habillage, chargez-les d’abord, puis définissez `fonts` :

```tsx
// Load the skin's families first (expo-font, @expo-google-fonts/*), then:
<SurfaceOneProvider skin={surface} fonts="skin">
```

## Ce qui change par rapport au web

- `onPress` remplace `onClick`, et `style` (fusionné en dernier) remplace `className`.
- Les états pressés remplacent les états de survol. L’anneau de focus s’affiche pour le focus clavier.
- Les dialogues et les sheets sont des modales natives : toucher le fond ou appuyer sur le bouton Retour d’Android les ferme.
- Le texte hérite de son composant : une chaîne dans un bouton ou un badge devient son libellé, et `SoneText` et `SoneIcon` reprennent la couleur et la taille environnantes.
- Le réglage de réduction des animations de l’appareil arrête les spinners, les skeletons et les transitions.

::note
Les formulaires, les overlays, les composants d’affichage et de données sont couverts. Les familles propres au web (sidebar, menus, tooltips, tableaux, markdown, flow, le chat IA et l’éditeur) ne le sont pas. Pour les blocs `mermaid`, il y a `SoneMermaidDiagram`.
::
