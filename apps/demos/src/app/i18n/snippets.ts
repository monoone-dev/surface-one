/** Code samples shared by every locale (code is never translated). */
export const SNIPPETS: Record<string, { lang: string; code: string }> = {
  install: {
    lang: "bash",
    code: "npm install @surface-one/angular @surface-one/tokens",
  },
  installVue: {
    lang: "bash",
    code: "npm install @surface-one/vue @surface-one/tokens",
  },
  nuxtConfig: {
    lang: "ts",
    code: `modules: ["@surface-one/vue/nuxt"]`,
  },
  installReact: {
    lang: "bash",
    code: "npm install @surface-one/react @surface-one/tokens",
  },
  reactStyles: {
    lang: "ts",
    code: `import "@surface-one/tokens";\nimport "@surface-one/react/styles.css";`,
  },
  installReactNative: {
    lang: "bash",
    code: "npm install @surface-one/react-native react-native-svg",
  },
  installExpo: {
    lang: "bash",
    code: "npx expo install @surface-one/react-native react-native-svg",
  },
  mermaidAngular: {
    lang: "ts",
    code: `// npm install mermaid
import { provideSoneMermaid } from "@surface-one/angular/markdown";

bootstrapApplication(App, {
  providers: [provideSoneMermaid(() => import("mermaid"))],
});`,
  },
  mermaidVue: {
    lang: "ts",
    code: `// npm install mermaid
import { SurfaceOne } from "@surface-one/vue";

app.use(SurfaceOne, { mermaid: () => import("mermaid") });
// or, on its own: provideSoneMermaid(app, () => import("mermaid"))`,
  },
  mermaidReact: {
    lang: "tsx",
    code: `// npm install mermaid
import { SurfaceOneProvider } from "@surface-one/react";

const loadMermaid = () => import("mermaid");

<SurfaceOneProvider mermaid={loadMermaid}>{children}</SurfaceOneProvider>;`,
  },
  mermaidReactNative: {
    lang: "tsx",
    code: `// DiagramCanvas.tsx — an Expo DOM component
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
/>;`,
  },
  reactNativeProvider: {
    lang: "tsx",
    code: `import { SurfaceOneProvider, SoneButton } from "@surface-one/react-native";
import { surface } from "@surface-one/react-native/skins";

export default function App() {
  return (
    <SurfaceOneProvider skin={surface} colorMode="system" accent="teal">
      <SoneButton onPress={save}>Save</SoneButton>
    </SurfaceOneProvider>
  );
}`,
  },
  reactNativeTokens: {
    lang: "tsx",
    code: `import { View } from "react-native";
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
}`,
  },
  reactNativeFonts: {
    lang: "tsx",
    code: `// Load the skin's families first (expo-font, @expo-google-fonts/*), then:
<SurfaceOneProvider skin={surface} fonts="skin">`,
  },
  angularStylesLine: {
    lang: "json",
    code: `"styles": ["@surface-one/tokens", "@surface-one/angular/styles.css"]`,
  },
  angularJson: {
    lang: "json",
    code: `"styles": [
  "@surface-one/tokens",
  "@surface-one/angular/styles.css",
  "src/styles.css"
]`,
  },
  localize: {
    lang: "bash",
    code: "ng add @angular/localize",
  },
  usage: {
    lang: "ts",
    code: `import { Component } from "@angular/core";
import { SoneButtonDirective } from "@surface-one/angular/button";
import { SoneSwitchComponent } from "@surface-one/angular/switch";

@Component({
  selector: "app-root",
  imports: [SoneButtonDirective, SoneSwitchComponent],
  template: \`
    <sone-switch [(checked)]="enabled" ariaLabel="Notifications" />
    <button soneBtn variant="outline" type="button">Save</button>
  \`,
})
export class App {
  enabled = true;
}`,
  },
  themeAttributes: {
    lang: "html",
    code: `<html lang="en" data-skin="surface" data-theme="dark" data-accent="teal">`,
  },
  themeScript: {
    lang: "html",
    code: `<script>
  try {
    const s = JSON.parse(localStorage.getItem("theme") ?? "{}");
    const r = document.documentElement;
    r.dataset.skin = s.skin ?? "surface";
    if (s.mode) r.dataset.theme = s.mode;
    if (s.accent) r.dataset.accent = s.accent;
  } catch {}
</script>`,
  },
  overrideTokens: {
    lang: "css",
    code: `:root[data-skin="surface"] {
  --radius: 1rem;
  --font-sans: "Figtree", system-ui, sans-serif;
}

:root[data-skin="surface"][data-theme="dark"] {
  --surface-base: oklch(18% 0.01 260);
}`,
  },
  layoutUtilities: {
    lang: "html",
    code: `<section class="stack" data-gap="4">
  <header class="row-between">
    <h2 class="truncate">Quarterly planning</h2>
    <button soneBtn variant="outline" size="sm" type="button">Share</button>
  </header>
  <div class="cluster">
    <span soneBadge>Product</span>
    <span soneBadge variant="secondary">Design</span>
  </div>
</section>`,
  },
  textUtilities: {
    lang: "html",
    code: `<p class="text-hint">Touch ID unlocks it for this session.</p>
<span class="text-caption">Edited 2 min ago</span>
<ul class="list-reset stack" data-gap="1">
  <li class="truncate">A long title that ends in an ellipsis…</li>
</ul>`,
  },
  stylelintInstall: {
    lang: "bash",
    code: `npm install -D stylelint @surface-one/stylelint-config
# or from GitHub Packages, under the same alias as the other packages:
npm install -D stylelint @surface-one/stylelint-config@npm:@monoone-dev/surface-one-stylelint-config`,
  },
  stylelintConfig: {
    lang: "js",
    code: `// stylelint.config.mjs
export default {
  extends: ["@surface-one/stylelint-config"],
  // Your own token definitions are the one place raw values belong.
  ignoreFiles: ["src/styles/tokens/**"],
};`,
  },
  stylelintDisable: {
    lang: "css",
    code: `.knob {
  /* stylelint-disable-next-line declaration-property-unit-disallowed-list -- the 3px halo is part of the glyph */
  box-shadow: 0 0 0 3px var(--surface-base);
}`,
  },
  fontFace: {
    lang: "css",
    code: `@font-face {
  font-family: "Figtree";
  font-weight: 300 900;
  font-display: swap;
  src: url("../fonts/figtree-latin-ext.woff2") format("woff2");
  unicode-range: U+0100-02BA, U+02BD-02C5, /* … */ U+A720-A7FF;
}`,
  },
  extractI18n: {
    lang: "bash",
    code: `ng extract-i18n --format json --output-path src/locale`,
  },
  commit: {
    lang: "bash",
    code: `git switch -c feat/sone-calendar
git commit -m "feat(calendar): add the sone-calendar component"`,
  },
  mcpClaude: {
    lang: "bash",
    code: "claude mcp add surface-one-angular -- npx -y @surface-one/angular-mcp@latest",
  },
  mcpCodex: {
    lang: "bash",
    code: "codex mcp add surface-one-angular -- npx -y @surface-one/angular-mcp@latest",
  },
  mcpCodexToml: {
    lang: "toml",
    code: `[mcp_servers.surface-one-angular]
command = "npx"
args = ["-y", "@surface-one/angular-mcp@latest"]`,
  },
  mcpVsCode: {
    lang: "json",
    code: `{
  "servers": {
    "surface-one-angular": {
      "command": "npx",
      "args": ["-y", "@surface-one/angular-mcp@latest"]
    }
  }
}`,
  },
  mcpJson: {
    lang: "json",
    code: `{
  "mcpServers": {
    "surface-one-angular": {
      "command": "npx",
      "args": ["-y", "@surface-one/angular-mcp@latest"]
    }
  }
}`,
  },
  skillsAdd: {
    lang: "bash",
    code: `npx @surface-one/skills add                 # Claude, Codex and Copilot
npx @surface-one/skills add --agent claude   # only one assistant
npx @surface-one/skills add --global         # user-level folders`,
  },
};
