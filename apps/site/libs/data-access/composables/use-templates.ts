import type { Component } from "vue";

export interface TemplateSources {
  slug: string;
  source: string;
  vue: string | null;
  react: string | null;
}

const sources = import.meta.glob<{ default: TemplateSources }>(
  "../generated/templates/*.json",
);
const screens = import.meta.glob<{ default: Component }>(
  "../../../../demos/src/app/templates/vue/*.vue",
);

export const loadTemplateSources = async (slug: string) =>
  (await sources[`../generated/templates/${slug}.json`]?.())?.default;

export const loadTemplateScreen = async (slug: string) => {
  const key = Object.keys(screens).find((path) =>
    path.endsWith(`/${slug}.vue`),
  );

  return key ? (await screens[key]?.())?.default : undefined;
};
