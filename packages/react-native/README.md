# @surface-one/react-native

React Native and Expo components of the SurfaceOne design system. They are the mobile twins of
`@surface-one/angular`, `@surface-one/vue` and `@surface-one/react`: the same tokens and skins,
the same component names (`Sone*`), the same props wherever they make sense on a phone, and the
same accessibility semantics (roles, names, states). React Native has no CSS, so the package does
not ship a stylesheet. Instead every token of `@surface-one/tokens` is resolved at build time into
React Native values, per skin × light/dark × accent. That includes `oklch()` and `color-mix()`
computed into sRGB, `rem` and `calc()` into dp, and shadows into `boxShadow`.

```bash
npm install @surface-one/react-native react-native-svg
```

Peer dependencies: `react` 19, `react-native` 0.78 or newer (the New Architecture, for
`boxShadow`) and `react-native-svg` 15 (icons, the spinner and the charts). Expo SDK 53+ works
out of the box: `npx expo install @surface-one/react-native react-native-svg`.

## Setup

```tsx
// App.tsx
import { SurfaceOneProvider, SoneButton } from "@surface-one/react-native";
import { surface } from "@surface-one/react-native/skins/surface";

export default function App() {
  return (
    <SurfaceOneProvider skin={surface} colorMode="system" accent="teal">
      <SoneButton onPress={() => console.log("saved")}>Save</SoneButton>
    </SurfaceOneProvider>
  );
}
```

`SurfaceOneProvider` is optional. Without it the components render Minimalist, light, in English.
It takes:

| Prop        | Default      | What it does                                                                                                                                                                                             |
| ----------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `skin`      | `minimalist` | A skin from `@surface-one/react-native/skins`: `surface`, `linen`, `studio`, `paper`, `minimalist`, `neumorphism`. Import one by its own path (`…/skins/surface`): Metro does not tree-shake the barrel. |
| `colorMode` | `"system"`   | `"light"`, `"dark"` or `"system"` (follows the device, the twin of `data-theme`).                                                                                                                        |
| `accent`    | `null`       | `"blue"`, `"teal"`, `"green"`, `"orange"` or `"pink"` (the twin of `data-accent`).                                                                                                                       |
| `tokens`    | none         | Token overrides on top of the skin: `{ accent: "#7c3aed", radius: 14 }`.                                                                                                                                 |
| `fonts`     | `"system"`   | `"system"` keeps the platform font; `"skin"` uses the skin's families (Geist, Figtree …), which you load yourself (e.g. `expo-font`); or name your own: `{ sans: "Inter", mono: "JetBrains Mono" }`.     |
| `messages`  | English      | Translations of the built-in strings, the same `SoneMessages` as the web packages.                                                                                                                       |

The device's reduce-motion setting is respected: spinners, skeletons and transitions stand
still while it is on.

## Tokens in your own components

```tsx
import { useSoneStyles, SoneText } from "@surface-one/react-native";

function Panel({ children }: { children: React.ReactNode }) {
  const s = useSoneStyles((t) => ({
    box: {
      padding: t.tokens.space4,
      borderRadius: t.tokens.radiusLg,
      backgroundColor: t.tokens.surfaceRaised,
      borderWidth: t.tokens.borderWidthThin,
      borderColor: t.tokens.border,
    },
  }));
  return <View style={s.box}>{children}</View>;
}
```

Every token has its CSS name in camelCase (`--btn-default-bg` → `btnDefaultBg`, `--space-4` →
`space4`). The values are typed by kind: colours are strings, lengths are dp, shadows are
`boxShadow` strings, and letter spacing (`em`) is read with `em(token, fontSize)`.
`useSoneTheme()` returns the whole theme (`tokens`, `scheme`, `skin`, `accent`, `fonts`,
`reduceMotion`). `resolveTokens(skin, scheme, accent)` works outside React.

Text inherits from its component, because React Native has no CSS inheritance. `SoneText` and
`SoneIcon` take the ink, size and weight of the button, badge or alert they sit in. You can set
these yourself with `SoneForegroundProvider`.

## From React to React Native

| React (web)                                            | React Native                                                             |
| ------------------------------------------------------ | ------------------------------------------------------------------------ |
| `import "@surface-one/tokens"` + `styles.css`          | `<SurfaceOneProvider skin={surface}>`: no CSS to load                    |
| `<html data-skin data-theme data-accent>`              | `skin`, `colorMode`, `accent` on the provider                            |
| `className`                                            | `style` (merged last)                                                    |
| `onClick`                                              | `onPress`                                                                |
| `<SoneButton as={Link}>`                               | wrap it: `<Link asChild><SoneButton>…</SoneButton></Link>` (Expo Router) |
| `value` + `onValueChange`, `defaultValue`              | the same                                                                 |
| `checked` + `onCheckedChange`, `open` + `onOpenChange` | the same                                                                 |
| `aria-*` props                                         | the same React Native `aria-*` props (`aria-label`, `aria-checked` …)    |
| hover states                                           | pressed states                                                           |
| `SoneDialog` / `SoneSheet` (portal)                    | React Native `Modal` (scrim press and Android back dismiss)              |
| `SoneCopyButton` writes the clipboard                  | pass `copy={(text) => Clipboard.setStringAsync(text)}` (expo-clipboard)  |

## Components

Actions and display: `SoneButton` / `SoneButtonGroup`, `SoneBadge`, `SoneCard` and its parts, `SoneCarousel` and its parts (a paging `ScrollView`, no auto-rotation),
`SoneAlert`, `SoneBanner`, `SoneAvatar`, `SoneSeparator`, `SoneSkeleton`, `SoneSpinner`,
`SoneStatusDot`, `SoneMark` (a gradient app mark in twelve tones), `SoneEmpty` and its parts, `SoneItem`, `SoneStat`, `SoneSectionHeading`,
`SonePageHeader`, `SoneIcon`, `SoneAppBar`, `SoneAvatarGroup`, `SoneTabBar`, `SoneBreadcrumb` and its parts, `SonePagination` and its parts.

Forms: `SoneInput`, `SoneTextarea` (`autosize` between `minRows` / `maxRows`, `showCount`) and the field parts, `SonePasswordInput`, `SoneSearchField`,
`SoneInputNumber`, `SoneInputOtp`, `SoneSwitch`, `SoneCheckbox`, `SoneRadioGroup` with `SoneRadio`, `SoneSlider`, `SoneSegmented`,
`SoneToggleGroup`, `SoneSelect`, `SoneCombobox`, `SoneRating`, `SoneChoiceCard`, `SoneFilterChips`,
`SoneStepper`, `SoneDateField` (also exported as `SoneDatePicker`), `SoneCalendar`, `SoneImagePicker`, `SoneFileUpload` (the app injects `pick`, files are
`{ name, size, type, uri }`; checked against `accept`, `maxSize` and `maxFiles`).

Overlays and disclosure: `SoneDialog`, `SoneAlertDialog`, `SoneSheet`, `SoneDrawer` (the bottom or top sheet with a drag handle that swipes it away or between `snapPoints`), `SoneConfirm`, `SoneCollapsible`,
`SoneDisclosure`, `SoneAccordion` and its parts, `SoneCopyButton`, `SoneLoadMore`, `SoneElapsedTimer`, `SoneToaster` with `toast()`,
`SonePopover` and its parts (anchored to its trigger, closed by a press outside, the back button or Escape),
`SoneHoverCard` and its parts (a long press previews the card; a hover after `openDelay` where there is a pointer),
`SoneContextMenu` and its parts (a long press opens a menu of `SoneContextMenuItem`s anchored to the trigger),
`SoneTooltip` (the React tooltip's props; it shows on a long press, and on focus or hover where
there is one, and reaches screen readers as the control's accessibility hint).

Data: `SoneProgress`, `SoneMeter`, `SoneSparkline`, `SoneBarList`, `SoneStackedBar`,
`SoneLineChart`, `SoneAreaChart`, `SoneDonutChart`, `SoneChartLegend`.

### Mobile patterns

These began on mobile. Like `SoneCopyButton`, they keep native modules out of the package: the
app injects them. `SoneAppBar`, `SoneAvatarGroup`, `SoneTabBar` and `SoneImagePicker` now have
web twins too (`<sone-app-bar>`, `<sone-avatar-group>`, `<sone-tab-bar>` and
`<sone-image-picker>` in Angular, the same names in Vue and React) with the same props. On the
web `topInset` / `bottomInset` become `env(safe-area-inset-top)` / `env(safe-area-inset-bottom)`,
a tab can be a link, and the image picker wraps a native `<input type="file">` instead of an
injected `pick`, its value a `File` or a URL.
`SoneToaster` + `toast()` (transient `default`, `success`, `warning`, `destructive` and `info`
messages: `toast.success("Saved")` from anywhere, one `<SoneToaster insets={…} />`) is the mobile
take on Angular's `<sone-toaster>`: an imperative `toast()` instead of a `toasts` input.

| Component         | What it is                                                                                                                                            |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SoneTabBar`      | A floating pill (or full-width) bottom tab bar: `items`, `value` / `onValueChange`, `bottomInset`; `renderIcon` takes your own icon library.          |
| `SoneAppBar`      | The top bar of a screen: back button, title, subtitle, trailing slot, `topInset`.                                                                     |
| `SoneAvatarGroup` | Overlapping avatars with a "+N" overflow; `people` or `SoneAvatar` children. `soneInitials(name)` is exported too.                                    |
| `SoneImagePicker` | A tappable image field (placeholder, preview, change, remove). `pick={() => Promise<uri \| undefined>}` is the app's picker (e.g. expo-image-picker). |
| `SoneDateField`   | A date field (`"YYYY-MM-DD"` values) that opens a built-in calendar sheet, or your `pick` (a native date dialog).                                     |

Safe areas are props, not a dependency: pass `useSafeAreaInsets()` values as `insets` /
`topInset` / `bottomInset`. Mount `SoneToaster` once, inside `SurfaceOneProvider` and after the
screens; it draws in the app's view tree, so it sits under a React Native `Modal`.

The web-only families (sidebar, rail, tab strip, dock, menus, the menubar and the navigation menu, tables and the data table, markdown, terminal,
flow, the resizable panels, the AI chat and the editor) have no React Native twin yet, and the
landing-page blocks (the page hero, the page section, the pricing plans, the site header and the page footer) are web only. The scroll area has none on purpose: a React Native
`ScrollView` already scrolls with the platform's own thin indicators.

## Mermaid diagrams

There is no markdown component, but `SoneMermaidDiagram` draws one ` ```mermaid ` block for
the app's own markdown view. Mermaid needs a DOM, so you pass it a canvas. On a phone that is an
Expo DOM component around `SoneDiagramDomCanvas` (install `mermaid` 11.15.0 or newer and
`dompurify`):

```tsx
// DiagramCanvas.tsx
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

// In the markdown view, for a code block with the language "mermaid":
<SoneMermaidDiagram
  source={token.text}
  renderCanvas={(props) => (
    <DiagramCanvas {...props} dom={{ matchContents: true }} />
  )}
/>;
```

Without `renderCanvas`, for a kind that is not drawn, for content that is not allowed and for
diagrams with mistakes, the source is shown with a note. Verified through react-native-web; not
yet on a device or simulator.

## Development

```bash
npm run test:react-native        # behaviour, rendered through react-native-web (vitest)
npm run typecheck:react-native
npm run playground:react-native  # every component in the browser via react-native-web (http://localhost:5177)
npm run build:react-native
```

The theme (`src/theme/generated`) and the glyphs (`src/components/icon/glyphs.generated.ts`) are
generated from `@surface-one/tokens` and `packages/angular/icon` by
`scripts/generate-native-theme.mjs` and `scripts/generate-native-icons.mjs`. Never edit them by hand.

## License

MIT
