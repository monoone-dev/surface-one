import { fileURLToPath } from "node:url";

import { LANGUAGES } from "./libs/model/languages.ts";
import { TEMPLATES } from "./libs/model/templates.ts";
import { THEME_SCRIPT } from "./libs/model/theme.ts";

const path = (to: string) => fileURLToPath(new URL(to, import.meta.url));

export default defineNuxtConfig({
  compatibilityDate: "2026-11-29",
  future: { compatibilityVersion: 5 },

  modules: [
    "@nuxt/content",
    "@nuxtjs/i18n",
    "@pinia/nuxt",
    "@vueuse/nuxt",
    "@surface-one/vue/nuxt",
  ],
  devtools: { enabled: true },

  components: {
    dirs: [{ path: "~/components/content", global: true, pathPrefix: false }],
  },
  imports: { scan: false },

  alias: {
    "@docs/model": path("./libs/model/index.ts"),
    "@docs/data-access": path("./libs/data-access/index.ts"),
    "@docs/ui-code": path("./libs/ui-code/index.ts"),
    "@docs/ui-shell": path("./libs/ui-shell/index.ts"),
    "@docs/feature-home": path("./libs/feature-home/index.ts"),
    "@docs/feature-components": path("./libs/feature-components/index.ts"),
    "@docs/feature-guide": path("./libs/feature-guide/index.ts"),
    "@docs/feature-theme": path("./libs/feature-theme/index.ts"),
    "@docs/feature-templates": path("./libs/feature-templates/index.ts"),
    "@docs/feature-changelog": path("./libs/feature-changelog/index.ts"),
  },

  css: ["~/assets/site.scss"],

  surfaceOne: { logoAssetBase: "/surface-one/brand/" },

  app: {
    baseURL: "/surface-one/",
    head: {
      meta: [
        { name: "color-scheme", content: "light dark" },
        { name: "format-detection", content: "telephone=no" },
      ],
      link: [
        {
          rel: "icon",
          type: "image/svg+xml",
          href: "/surface-one/favicon.svg",
        },
        { rel: "apple-touch-icon", href: "/surface-one/apple-touch-icon.png" },
        { rel: "manifest", href: "/surface-one/site.webmanifest" },
      ],
      script: [{ innerHTML: THEME_SCRIPT, tagPosition: "head" }],
    },
  },

  content: {
    experimental: { sqliteConnector: "native" },
    build: { markdown: { highlight: false } },
  },

  i18n: {
    baseUrl: "https://monoone.dev",
    strategy: "prefix_except_default",
    defaultLocale: "en",
    trailingSlash: true,
    locales: LANGUAGES.map(({ code, tag, name }) => ({
      code,
      language: tag,
      name,
      file: `${code}.json`,
    })),
    detectBrowserLanguage: false,
  },

  routeRules: {
    "/guide": { redirect: "/surface-one/guide/introduction/" },
    "/release": { redirect: "/surface-one/changelog/" },
  },

  nitro: {
    // Nitro would also rewrite this text inside the code samples and break their quotes.
    replace: { "typeof window": "typeof window" },
    prerender: {
      crawlLinks: true,
      ignore: ["/surface-one/storybook"],
      routes: [
        "/",
        "/404.html",
        "/guide",
        "/release",
        ...TEMPLATES.map((slug) => `/templates/${slug}/embed`),
      ],
    },
  },

  typescript: {
    strict: true,
    tsConfig: {
      include: ["../libs/**/*"],
      compilerOptions: {
        noUnusedLocals: true,
        noUnusedParameters: true,
        noUncheckedIndexedAccess: true,
      },
    },
  },
});
