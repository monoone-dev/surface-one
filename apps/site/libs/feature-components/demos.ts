import { markRaw, type Component } from "vue";

const demos = import.meta.glob<{ default: Component }>(
  "../../../demos/src/app/demos/vue/*.vue",
);

export const loadDemo = async (slug: string) => {
  const key = Object.keys(demos).find((path) => path.endsWith(`/${slug}.vue`));
  const demo = key ? await demos[key]?.() : undefined;

  return demo ? markRaw(demo.default) : undefined;
};
