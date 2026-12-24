import { RenderMode, type ServerRoute } from "@angular/ssr";

import { CATALOG } from "./catalog/catalog";
import { TEMPLATE_SLUGS } from "./templates/registry";

/** Every page is prerendered: the build proves each demo and template renders on the server. */
export const serverRoutes: ServerRoute[] = [
  {
    path: "components/:slug",
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => CATALOG.map((e) => ({ slug: e.slug })),
  },
  {
    path: "templates/:slug",
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => TEMPLATE_SLUGS.map((slug) => ({ slug })),
  },
  { path: "**", renderMode: RenderMode.Prerender },
];
