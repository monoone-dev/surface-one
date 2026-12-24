import { defineCollection, defineContentConfig } from "@nuxt/content";
import { z } from "zod";

import { LANGUAGES } from "./libs/model/languages.ts";

const page = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  order: z.number(),
});
const component = page.extend({ category: z.string() });

export default defineContentConfig({
  collections: Object.fromEntries(
    LANGUAGES.flatMap(({ code }) => [
      [
        `components_${code}`,
        defineCollection({
          type: "page",
          source: { include: `${code}/components/*.md`, prefix: "/components" },
          schema: component,
        }),
      ],
      [
        `guide_${code}`,
        defineCollection({
          type: "page",
          source: { include: `${code}/guide/*.md`, prefix: "/guide" },
          schema: page,
        }),
      ],
    ]),
  ),
});
