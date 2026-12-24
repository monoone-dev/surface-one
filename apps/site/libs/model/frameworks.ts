export const FRAMEWORKS = [
  { id: "angular", label: "Angular", lang: "ts", extension: "component.ts" },
  { id: "vue", label: "Vue / Nuxt", lang: "vue", extension: "vue" },
  { id: "react", label: "React / Next.js", lang: "tsx", extension: "tsx" },
  { id: "react-native", label: "React Native", lang: "tsx", extension: "tsx" },
] as const;

export type Framework = (typeof FRAMEWORKS)[number];
export type FrameworkId = Framework["id"];

export const DEFAULT_FRAMEWORK: FrameworkId = "vue";
export const FRAMEWORK_KEY = "sone-docs-framework";

export const frameworkOf = (id: FrameworkId): Framework =>
  FRAMEWORKS.find((f) => f.id === id) ?? FRAMEWORKS[1];

export const installCommand = (id: FrameworkId) =>
  id === "react-native"
    ? "npm install @surface-one/react-native react-native-svg"
    : `npm install @surface-one/${id} @surface-one/tokens`;
