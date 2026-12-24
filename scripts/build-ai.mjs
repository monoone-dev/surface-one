// Builds everything AI assistants read about SurfaceOne from ONE source of truth
// (the catalogue, the generated API, the demos with their Vue and React twins, the
// component sources, the templates, the guide copy, the Vue / React / React Native READMEs,
// CHANGELOG.md and the token files):
//
//   packages/angular-mcp/data/surface-one-angular.json   ← @surface-one/angular-mcp
//   packages/skills/skills/*/references/*.md              ← @surface-one/skills
//   apps/demos/src/app/catalog/availability.generated.json ← the docs component pages
//
// Run with `npm run ai:build` (part of `npm run build`). Never edit the outputs by hand.
import { existsSync } from "node:fs";
import { join } from "node:path";

import { readChangelog } from "./changelog.mjs";
import {
  DEMOS_APP as docs,
  abs,
  readJson,
  readText as read,
  rel,
  siteUrl,
  walk,
  writeJson,
  writeText as write,
} from "./lib/repo.mjs";
import { reactApi } from "./lib/react-api.mjs";
import { catalogEntries, literalText, parse, ts } from "./lib/source.mjs";
import * as sass from "sass";

// The copy is what the published site renders: its messages and its Markdown pages.
const en = readJson("apps/site/i18n/locales/en.json");
const sitePage = (path) => {
  const file = `apps/site/content/en/${path}.md`;
  const [, head, body] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(read(file));
  const field = (name) => {
    const value = new RegExp(`^${name}: (.*)$`, "m").exec(head)?.[1];
    if (value === undefined) throw new Error(`${file}: no ${name}`);
    return value.startsWith('"') ? JSON.parse(value) : value;
  };
  return { field, body: body.trim() };
};
const { SNIPPETS } = await import(abs(`${docs}/i18n/snippets.ts`));
const api = readJson(`${docs}/catalog/api.generated.json`);
const SITE_URL = siteUrl();
const VERSION = readJson("packages/angular/package.json").version;
const catalog = catalogEntries();

const optional = (path) => (existsSync(abs(path)) ? read(path) : null);

// ---------- Demos: one source, three frameworks ----------
/** Where the Angular template goes back into the stored demo component (see the MCP server). */
const TEMPLATE_SLOT = "/*@template*/";
const escapeTemplate = (s) =>
  s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");

/** A snippet literal (`TEMPLATE`): its text, never interpolated. */
function snippet(node, file, name) {
  if (ts.isTemplateExpression(node))
    throw new Error(
      `${file}: ${name} must not interpolate (\${…}); escape it as \\\${`,
    );
  return literalText(node);
}

/**
 * Splits a docs demo (apps/demos/src/app/demos/<slug>.demo.ts) into the Angular template and
 * the Angular component (the template replaced by TEMPLATE_SLOT, so it is stored once). Its
 * Vue and React twins are real files next to it (demos/vue/<slug>.vue, demos/react/<slug>.tsx).
 */
function splitDemo(file) {
  const source = read(file);
  const sf = parse(file, source);
  const out = { template: "", component: source, vue: null, react: null };
  const cuts = [];
  for (const statement of sf.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const d of statement.declarationList.declarations) {
      if (!ts.isIdentifier(d.name) || !d.initializer) continue;
      const name = d.name.text;
      if (name === "TEMPLATE") {
        out.template = snippet(d.initializer, file, name) ?? "";
        const from = d.initializer.getStart(sf) + 1;
        const to = d.initializer.getEnd() - 1;
        // Only when the template round-trips exactly; otherwise the component keeps it.
        if (escapeTemplate(out.template) === source.slice(from, to))
          cuts.push([from, to, TEMPLATE_SLOT]);
      }
    }
  }
  let component = source;
  for (const [from, to, by] of cuts.sort((a, b) => b[0] - a[0]))
    component = component.slice(0, from) + by + component.slice(to);
  out.component = component;
  const slug = file
    .split("/")
    .pop()
    .replace(/\.demo\.ts$/, "");
  out.vue = optional(`${docs}/demos/vue/${slug}.vue`);
  out.react = optional(`${docs}/demos/react/${slug}.tsx`);
  return out;
}

/** The names a snippet imports from one package (`import { SoneButton } from "@surface-one/vue"`). */
function importedNames(code, pkg) {
  const names = [];
  const re = new RegExp(
    `import\\s+(?:type\\s+)?\\{([^}]*)\\}\\s*from\\s*["']${pkg.replace("/", "\\/")}["']`,
    "g",
  );
  for (const [, list] of code.matchAll(re))
    for (const part of list.split(",")) {
      const name = part
        .replace(/^\s*type\s+/, "")
        .split(/\s+as\s+/)[0]
        .trim();
      if (name) names.push(name);
    }
  return [...new Set(names)];
}

const twin = (code, pkg) =>
  code ? { import: pkg, names: importedNames(code, pkg), example: code } : null;

// ---------- Components ----------
const components = catalog.map((entry) => {
  const entryApi = api[entry.slug];
  const demo = splitDemo(`${docs}/demos/${entry.slug}.demo.ts`);
  const files = walk(
    `packages/angular/${entry.slug}`,
    (f) => !f.endsWith(".stories.ts") && !f.endsWith("ng-package.json"),
  ).map(rel);
  return {
    slug: entry.slug,
    name: entry.name,
    category: entry.category,
    categoryName: en.components.categories[entry.category].name,
    description: sitePage(`components/${entry.slug}`).field("description"),
    import: entryApi.import,
    symbols: entryApi.symbols,
    storybook: entryApi.stories.map(
      (s) => `${SITE_URL}/storybook/?path=/docs/${s.id}`,
    ),
    docsUrl: `${SITE_URL}/components/${entry.slug}/`,
    // The MCP server's loadData() turns these back into `example` / `exampleSource`.
    angular: { template: demo.template, component: demo.component },
    vue: twin(demo.vue, "@surface-one/vue"),
    react: twin(demo.react, "@surface-one/react"),
    source: files
      .filter((f) => /\.(ts|html)$/.test(f))
      .map((path) => ({ path, content: read(path) })),
    styles: files
      .filter((f) => /\.(css|scss)$/.test(f))
      .map((path) => ({ path, content: read(path) })),
  };
});

// A demo also imports helpers of other families (the sidebar demo uses SoneButton and
// SoneIcon): a name belongs to the family whose Angular class it mirrors
// (SoneStatusOrb ← SoneStatusOrbComponent → recording), else to the family whose slug is
// its longest prefix (SoneSidebarMenuButton → sidebar, SoneIcon → icon) or alias
// (SoneField* → input); names nothing prefixes stay where they are.
{
  const ALIASES = { field: "input", tabs: "toggle-group" };
  const key = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const byClass = new Map();
  for (const c of components)
    for (const sym of c.symbols)
      byClass.set(sym.name.replace(/(Component|Directive|Pipe)$/, ""), c);
  const prefixes = [
    ...components.map((c) => [key(c.slug), c]),
    ...Object.entries(ALIASES).map(([alias, slug]) => [
      alias,
      components.find((c) => c.slug === slug),
    ]),
  ].sort((a, b) => b[0].length - a[0].length);
  const owner = (name) =>
    byClass.get(name) ??
    prefixes.find(([p]) => key(name.replace(/^Sone/, "")).startsWith(p))?.[1];
  for (const c of components)
    for (const framework of ["vue", "react"]) {
      const twin = c[framework];
      if (!twin) continue;
      const own = twin.names.filter((n) => {
        const o = owner(n);
        return !o || o === c;
      });
      if (own.length) twin.names = own;
    }
}

// What each twin package really exports, by family. A demo shows how a twin is used, but a
// family can have a twin with no demo yet (the recording family's SoneElapsedTimer) and React
// Native has no demos at all, so availability is read from the sources: a Sone* name belongs
// to the family whose Angular class it mirrors (SoneElapsedTimer ← SoneElapsedTimerComponent),
// else to the family whose slug prefixes it.
{
  const ALIASES = {
    field: "input",
    tabs: "toggle-group",
    empty: "empty-state",
  };
  const key = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const byClass = new Map();
  for (const c of components)
    for (const sym of c.symbols)
      byClass.set(sym.name.replace(/(Component|Directive|Pipe)$/, ""), c);
  const prefixes = [
    ...components.map((c) => [key(c.slug), c]),
    ...Object.entries(ALIASES).map(([alias, slug]) => [
      alias,
      components.find((c) => c.slug === slug),
    ]),
  ].sort((a, b) => b[0].length - a[0].length);
  const familyOf = (name) =>
    byClass.get(name) ??
    prefixes.find(([p]) => key(name.replace(/^Sone/, "")).startsWith(p))?.[1];
  const exportsOf = (dir, re) => {
    const byFamily = new Map();
    for (const file of walk(
      dir,
      (f) => /\.(tsx?|vue)$/.test(f) && !f.includes(".generated."),
    ))
      for (const [, name] of read(file).matchAll(re)) {
        const c = familyOf(name);
        if (c)
          byFamily.set(c, [...new Set([...(byFamily.get(c) ?? []), name])]);
      }
    return byFamily;
  };
  const EXPORT = /^export (?:function|const) (Sone[A-Za-z]+)/gm;
  for (const [framework, dir] of [
    ["vue", "packages/vue/src/components"],
    ["react", "packages/react/src/components"],
    ["react-native", "packages/react-native/src/components"],
  ]) {
    for (const [c, names] of exportsOf(dir, EXPORT)) {
      if (c[framework]) continue;
      c[framework] = {
        import: `@surface-one/${framework}`,
        names: names.sort(),
        example: null,
      };
    }
  }
  // React also serves what its entry point really exports, with the props the sources declare:
  // every part of a family (a demo imports only the ones it shows) and its own API.
  const reactExports = reactApi();
  for (const name of reactExports.keys()) {
    const twin = familyOf(name)?.react;
    if (twin && !twin.names.includes(name)) twin.names.push(name);
  }
  for (const c of components) {
    if (!c.react) continue;
    c.react.names.sort();
    c.react.api = c.react.names
      .filter((name) => reactExports.has(name))
      .map((name) => ({ name, ...reactExports.get(name) }));
  }
}

// ---------- Guide pages as markdown ----------
/** The site's `::note` blocks as plain Markdown quotes. */
const plainMarkdown = (body) =>
  body.replace(
    /^::note\n([\s\S]*?)\n::$/gm,
    (_, text) => `> ${text.trim().replace(/\n/g, "\n> ")}`,
  );

const guide = walk("apps/site/content/en/guide", (_, name) =>
  name.endsWith(".md"),
)
  .map((file) => {
    const slug = file.split("/").pop().replace(/\.md$/, "");
    const { field, body } = sitePage(`guide/${slug}`);
    return { slug, order: Number(field("order")), field, body };
  })
  .sort((a, b) => a.order - b.order)
  .map(({ slug, field, body }) => ({
    path: `/docs/angular/guide/${slug}`,
    url: `${SITE_URL}/guide/${slug}/`,
    title: field("title"),
    description: field("description"),
    markdown: `# ${field("title")}\n\n${field("description")}\n\n${plainMarkdown(body)}\n`,
  }));
/** A package README as a docs page, without its Development and License sections. */
const readme = (dir) =>
  read(`${dir}/README.md`)
    .split(/^(?=## )/m)
    .filter((s) => !/^## (Development|License)\b/.test(s))
    .join("")
    .trim() + "\n";
const packageDocs = [
  {
    path: "/docs/vue/package",
    url: `${SITE_URL}/guide/installation/`,
    title: "@surface-one/vue",
    description:
      "Vue 3 / Nuxt: install, the Nuxt module and the Vue plugin, from Angular to Vue, the components.",
    markdown: readme("packages/vue"),
  },
  {
    path: "/docs/react/package",
    url: `${SITE_URL}/guide/installation/`,
    title: "@surface-one/react",
    description:
      "React 19 / Next.js: install, the provider, from Vue to React, the components.",
    markdown: readme("packages/react"),
  },
  {
    path: "/docs/react-native/package",
    url: `${SITE_URL}/guide/react-native/`,
    title: "@surface-one/react-native",
    description:
      "React Native / Expo: install, the provider and skins, tokens in your own views, from React to React Native, the components.",
    markdown: readme("packages/react-native"),
  },
];
const release = readChangelog().map(({ version, date, markdown }) => ({
  path: `/docs/angular/releases/v${version.replace(/\./g, "-")}`,
  url: `${SITE_URL}/changelog/#v${version}`,
  title: `v${version} (${date})`,
  description: `What changed in SurfaceOne v${version}, released ${date}.`,
  markdown: `# v${version} (${date})\n\n${markdown}\n`,
}));

// ---------- Templates (Angular, and the Vue / React twins when there are) ----------
// The displayed sources, with each template's shared data and stylesheet inlined
// (scripts/build-template-sources.mjs), so a copied template stands alone.
const templateSources = readJson(
  `${docs}/templates/sources/templates.generated.json`,
);
const templates = Object.entries(en.templates.items).map(([slug, t]) => ({
  slug,
  title: t.title,
  description: t.description,
  url: `${SITE_URL}/templates/${slug}/`,
  source: templateSources[slug].angular,
  vue: templateSources[slug].vue ?? null,
  react: templateSources[slug].react ?? null,
}));

// ---------- Theme variables ----------
// The values are RESOLVED, as a browser computes them: the token stylesheets are put
// together in css/index.css order (the skins compiled from their Sass, then the shared
// files, the accents, the fonts and the defaults) and read through the tokens package's own
// cascade model, so `var()` chains never reach the assistant. css/ itself is not used: it is
// a build output, and `npm run generate` runs before `npm run build:tokens`.
const SKINS = [
  "studio",
  "paper",
  "minimalist",
  "neumorphism",
  "surface",
  "linen",
];
const SHARED_FILES = ["typography", "layout", "scale", "accents"];
const ACCENTS = ["blue", "teal", "green", "orange", "pink"];
const tokensSrc = abs("packages/tokens/src");
const { INDEX_IMPORTS } = await import(
  abs("packages/tokens/scripts/generate.mjs")
);
const { cascade, parseRules, resolveAll } = await import(
  abs("packages/tokens/scripts/cascade.mjs")
);
const tokenCss = (file) => {
  if (file === "themes.css")
    return sass.compile(join(tokensSrc, "themes/index.scss"), {
      style: "expanded",
    }).css;
  const shared = file.replace(/\.css$/, "");
  return read(
    SHARED_FILES.includes(shared)
      ? `packages/tokens/src/tokens/${file}`
      : `packages/tokens/src/${file}`,
  );
};
const tokenRules = parseRules(INDEX_IMPORTS.map(tokenCss).join("\n"));
/** Every custom property, resolved, in one document state. */
const resolvedIn = (skin, mode, accent = null) =>
  Object.fromEntries(
    Object.entries(
      resolveAll(
        cascade(tokenRules, { skin, theme: mode, mediaDark: false, accent }),
      ),
    ).filter(([prop]) => prop.startsWith("--")),
  );
/** What `next` changes from `base`. */
const changed = (next, base) =>
  Object.fromEntries(
    Object.entries(next).filter(([prop, value]) => base[prop] !== value),
  );

const base = {
  light: resolvedIn(null, "light"),
  dark: resolvedIn(null, "dark"),
};
// The shared files: what each declares unconditionally (the palette primitives, for accents).
const shared = Object.fromEntries(
  SHARED_FILES.map((f) => {
    const props = new Set(
      parseRules(read(`packages/tokens/src/tokens/${f}.css`))
        .filter((r) => !r.media && r.selectors.some((sel) => !sel.conds.length))
        .flatMap((r) => r.decls.map((d) => d.prop)),
    );
    return [
      f,
      Object.fromEntries([...props].map((prop) => [prop, base.light[prop]])),
    ];
  }),
);
const sharedProps = new Set(Object.values(shared).flatMap(Object.keys));
const full = {};
const skins = {};
for (const skin of SKINS) {
  full[skin] = {
    light: resolvedIn(skin, "light"),
    dark: resolvedIn(skin, "dark"),
  };
  skins[skin] =
    skin === "minimalist"
      ? {
          light: Object.fromEntries(
            Object.entries(full[skin].light).filter(
              ([p]) => !sharedProps.has(p),
            ),
          ),
          dark: changed(full[skin].dark, full[skin].light),
        }
      : {
          light: changed(full[skin].light, base.light),
          dark: changed(full[skin].dark, full[skin].light),
        };
}
// A picked accent (`data-accent`) re-points the accent roles at its palette, over any skin.
const accents = Object.fromEntries(
  ACCENTS.map((hue) => [
    hue,
    {
      light: changed(resolvedIn(null, "light", hue), base.light),
      dark: changed(resolvedIn(null, "dark", hue), base.dark),
    },
  ]),
);
const theme = {
  attributes: {
    "data-skin": SKINS,
    "data-theme": ["light", "dark", "system (or no attribute)"],
    "data-accent": [
      "blue",
      "teal",
      "green",
      "orange",
      "pink",
      "(no attribute = the skin's accent)",
    ],
  },
  note: "Values are resolved, as a browser computes them (no var() left). Minimalist light is the base layer every skin starts from and lists every token; another skin's light lists what differs from it, each dark what differs from that skin's light, and each accent what data-accent changes (Minimalist).",
  skins,
  shared,
  accents,
};

const data = {
  name: "@surface-one/angular",
  version: VERSION,
  site: SITE_URL,
  storybook: `${SITE_URL}/storybook/`,
  install: SNIPPETS.install.code,
  styles: SNIPPETS.angularJson.code,
  frameworks: {
    angular: {
      package: "@surface-one/angular",
      install: SNIPPETS.install.code,
      setup: SNIPPETS.angularJson.code,
    },
    vue: {
      package: "@surface-one/vue",
      install: SNIPPETS.installVue.code,
      setup: SNIPPETS.nuxtConfig.code,
    },
    react: {
      package: "@surface-one/react",
      install: SNIPPETS.installReact.code,
      setup: SNIPPETS.reactStyles.code,
    },
    "react-native": {
      package: "@surface-one/react-native",
      install: SNIPPETS.installReactNative.code,
      setup: SNIPPETS.reactNativeProvider.code,
    },
  },
  categories: Object.fromEntries(
    Object.entries(en.components.categories).map(([k, v]) => [k, v]),
  ),
  components,
  docs: [...guide, ...packageDocs, ...release],
  templates,
  theme,
};

const mcpOut = "packages/angular-mcp/data/surface-one-angular.json";
writeJson(mcpOut, data, 0);

// ---------- Availability per framework (the docs component pages) ----------
// The same exports-based availability as the MCP data: which packages have each family.
writeJson(
  `${docs}/catalog/availability.generated.json`,
  Object.fromEntries(
    components.map((c) => [
      c.slug,
      {
        angular: true,
        vue: !!c.vue,
        react: !!c.react,
        reactNative: !!c["react-native"],
      },
    ]),
  ),
);

// ---------- Skill references ----------
const skillRoot = "packages/skills/skills";
// No version in the header: release-please bumps the version without regenerating these files.
const header = (title) =>
  `<!-- Generated by scripts/build-ai.mjs from the SurfaceOne sources. Do not edit. -->\n\n# ${title}\n\n`;

const componentsMd =
  header("SurfaceOne — component catalogue") +
  `Install: \`${SNIPPETS.install.code}\`. One entry point per component family; import from it.\n\n` +
  Object.entries(en.components.categories)
    .map(([key, cat]) => {
      const rows = components
        .filter((c) => c.category === key)
        .map((c) => {
          const selectors = c.symbols
            .filter((s) => s.kind !== "pipe")
            .map((s) => `\`${s.selector}\``)
            .slice(0, 6)
            .join(", ");
          const all = c.symbols.map((s) => s.name);
          const names =
            all.length > 8
              ? `${all.slice(0, 6).join(", ")}, /* +${all.length - 6} more */`
              : all.join(", ");
          return `### ${c.name}\n\n${c.description}\n\n- Import: \`import { ${names} } from "${c.import}";\`\n- Selectors: ${selectors}\n- Docs: ${c.docsUrl}\n`;
        })
        .join("\n");
      return `## ${cat.name}\n\n${cat.description}\n\n${rows}`;
    })
    .join("\n");

const tokensMd =
  header("SurfaceOne — design tokens") +
  `Attributes on \`<html>\`: \`data-skin\` (${SKINS.join(" | ")}), ` +
  "`data-theme` (light | dark | system), `data-accent` (blue | teal | green | orange | pink; absent = the skin's accent).\n\n" +
  "## Shared token files\n\n" +
  Object.entries(shared)
    .map(
      ([file, vars]) =>
        `### ${file}.css\n\n${Object.entries(vars)
          .map(([k, v]) => `- \`${k}: ${v}\``)
          .join("\n")}\n`,
    )
    .join("\n") +
  "\n## Semantic colour roles and chart colours (Studio light)\n\n" +
  Object.entries(full.studio.light)
    .filter(([k]) =>
      /^--(surface|text|accent|border|danger|success|warning|chart)/.test(k),
    )
    .map(([k, v]) => `- \`${k}: ${v}\``)
    .join("\n") +
  "\n";

write(
  join(skillRoot, "surface-one-angular/references/components.md"),
  componentsMd,
);
write(join(skillRoot, "surface-one-theming/references/tokens.md"), tokensMd);
write(
  join(skillRoot, "surface-one-angular/references/setup.md"),
  header("SurfaceOne — setup") +
    guide
      .find((g) => g.path.endsWith("/installation"))
      .markdown.replace(/^# .*\n+/, ""),
);

// The Vue and React skills: the families each package has, with their Sone* names.
const twinComponentsMd = (framework, label, install) => {
  const missing = components.filter((c) => !c[framework]);
  const noDemo = components.filter(
    (c) => c[framework] && !c[framework].example,
  );
  return (
    header(`SurfaceOne for ${label} — component catalogue`) +
    `Install: \`${install}\`. Every component is exported from \`@surface-one/${framework}\`; ` +
    (framework === "react"
      ? "the MCP server's `get_component_docs` lists each one's props, read from the package's sources.\n\n"
      : "its props are the Angular inputs of the same family (see the docs page for the API).\n\n") +
    Object.entries(en.components.categories)
      .map(([key, cat]) => {
        const rows = components
          .filter((c) => c.category === key && c[framework])
          .map(
            (c) =>
              `### ${c.name}\n\n${c.description}\n\n- Import: \`import { ${c[framework].names.join(", ")} } from "@surface-one/${framework}";\`\n- Docs: ${c.docsUrl}\n`,
          );
        return rows.length
          ? `## ${cat.name}\n\n${cat.description}\n\n${rows.join("\n")}`
          : "";
      })
      .filter(Boolean)
      .join("\n") +
    (missing.length
      ? `\n## Not in @surface-one/${framework} yet\n\n${missing.map((c) => c.name).join(", ")} — Angular only for now.\n`
      : "") +
    (noDemo.length
      ? `\n## Partly there\n\n${noDemo.map((c) => `${c.name} (${c[framework].names.join(", ")})`).join(", ")} — only these parts so far, with no docs demo yet.\n`
      : "")
  );
};
for (const [framework, label, install, doc] of [
  ["vue", "Vue", SNIPPETS.installVue.code, packageDocs[0]],
  ["react", "React", SNIPPETS.installReact.code, packageDocs[1]],
]) {
  write(
    join(skillRoot, `surface-one-${framework}/references/components.md`),
    twinComponentsMd(framework, label, install),
  );
  write(
    join(skillRoot, `surface-one-${framework}/references/setup.md`),
    header(`SurfaceOne for ${label} — setup`) +
      doc.markdown.replace(/^# .*\n+/, ""),
  );
}

// The React Native skill: the package has no docs demos; its names come from its sources
// (see "What each twin package really exports" above).
{
  const names = new Map(
    components
      .filter((c) => c["react-native"])
      .map((c) => [c, c["react-native"].names]),
  );
  const doc = packageDocs.find((d) => d.path === "/docs/react-native/package");
  write(
    join(skillRoot, "surface-one-react-native/references/components.md"),
    header("SurfaceOne for React Native — component catalogue") +
      `Install: \`${SNIPPETS.installReactNative.code}\`. Every component is exported from ` +
      "`@surface-one/react-native`; its props follow the React twin (see the docs page), with " +
      "`onPress` for `onClick` and `style` for `className`.\n\n" +
      Object.entries(en.components.categories)
        .map(([k, cat]) => {
          const rows = components
            .filter((c) => c.category === k && names.has(c))
            .map(
              (c) =>
                `### ${c.name}\n\n${c.description}\n\n- Import: \`import { ${[...new Set(names.get(c))].sort().join(", ")} } from "@surface-one/react-native";\`\n- Docs: ${c.docsUrl}\n`,
            );
          return rows.length
            ? `## ${cat.name}\n\n${cat.description}\n\n${rows.join("\n")}`
            : "";
        })
        .filter(Boolean)
        .join("\n") +
      `\n## Not in @surface-one/react-native yet\n\n${components
        .filter((c) => !names.has(c))
        .map((c) => c.name)
        .join(", ")} — web only for now.\n`,
  );
  write(
    join(skillRoot, "surface-one-react-native/references/setup.md"),
    header("SurfaceOne for React Native — setup") +
      doc.markdown.replace(/^# .*\n+/, ""),
  );
}

const kb = (n) => `${Math.round(n / 1024)} kB`;
console.log(
  `ai: ${components.length} components, ${guide.length + packageDocs.length + release.length} docs, ${templates.length} templates → ${mcpOut} (${kb(JSON.stringify(data).length)}), skill references`,
);
