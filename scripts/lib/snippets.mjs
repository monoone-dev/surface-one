// The install and setup code scripts/build-ai.mjs puts in the MCP data and the skill references.
export const SNIPPETS = {
  install: "npm install @surface-one/angular @surface-one/tokens",
  angularJson: `"styles": [
  "@surface-one/tokens",
  "@surface-one/angular/styles.css",
  "src/styles.css"
]`,
  installVue: "npm install @surface-one/vue @surface-one/tokens",
  nuxtConfig: `modules: ["@surface-one/vue/nuxt"]`,
  installReact: "npm install @surface-one/react @surface-one/tokens",
  reactStyles: `import "@surface-one/tokens";
import "@surface-one/react/styles.css";`,
  installReactNative: "npm install @surface-one/react-native react-native-svg",
  reactNativeProvider: `import { SurfaceOneProvider, SoneButton } from "@surface-one/react-native";
import { surface } from "@surface-one/react-native/skins";

export default function App() {
  return (
    <SurfaceOneProvider skin={surface} colorMode="system" accent="teal">
      <SoneButton onPress={save}>Save</SoneButton>
    </SurfaceOneProvider>
  );
}`,
};
