// The docs site's data, one lazy file per page, from what the MCP server ships
// (packages/angular-mcp/data, written by scripts/build-ai.mjs), so both always agree.
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const out = fileURLToPath(
  new URL("../libs/data-access/generated/", import.meta.url),
);
const data = JSON.parse(
  readFileSync(
    `${root}packages/angular-mcp/data/surface-one-angular.json`,
    "utf8",
  ),
);
const DOCS = `${root}apps/demos/src/app`;

const write = (path, value) =>
  writeFileSync(`${out}${path}`, JSON.stringify(value));
const importOf = (source, pkg) =>
  source?.match(new RegExp(`^import \\{[^}]*\\} from "${pkg}";$`, "m"))?.[0] ??
  null;
const angularImports = (source) =>
  (
    source?.match(/^import \{[^}]*\} from "@surface-one\/angular[^"]*";$/gm) ??
    []
  ).join("\n") || null;

// Every page exists in every language: a missing translation fails the build.
const content = fileURLToPath(new URL("../content/", import.meta.url));
const locales = readdirSync(content);
const wanted = [
  ...data.components.map((c) => `components/${c.slug}.md`),
  ...readdirSync(`${content}en/guide`).map((file) => `guide/${file}`),
];
const missing = locales.flatMap((locale) =>
  wanted
    .filter((file) => !existsSync(`${content}${locale}/${file}`))
    .map((file) => `${locale}/${file}`),
);
if (missing.length) {
  console.error(`site content: missing pages\n  ${missing.join("\n  ")}`);
  process.exit(1);
}
const keysOf = (value, prefix = "") =>
  Object.entries(value).flatMap(([key, child]) =>
    child && typeof child === "object"
      ? keysOf(child, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );
const messages = (locale) =>
  keysOf(
    JSON.parse(
      readFileSync(
        fileURLToPath(
          new URL(`../i18n/locales/${locale}.json`, import.meta.url),
        ),
        "utf8",
      ),
    ),
  );
const reference = messages("en");
for (const locale of locales) {
  const own = new Set(messages(locale));
  const absent = reference.filter((key) => !own.has(key));
  if (absent.length) {
    console.error(`site messages: ${locale} lacks ${absent.join(", ")}`);
    process.exit(1);
  }
}

rmSync(out, { recursive: true, force: true });
mkdirSync(`${out}components`, { recursive: true });
mkdirSync(`${out}templates`, { recursive: true });

for (const c of data.components) {
  const names = (key) => c[key]?.names ?? [];
  const native = names("react-native");
  write(`components/${c.slug}.json`, {
    storybook: c.storybook?.[0]?.split("/storybook/")[1] ?? "",
    angular: {
      source: c.angular?.component ?? null,
      imports: angularImports(c.angular?.component),
      parts: c.symbols.map((s) => ({
        name: s.name,
        selector: s.selector,
        description: s.description,
        props: s.inputs,
        events: s.outputs,
      })),
    },
    vue: {
      source: c.vue?.example ?? null,
      imports: importOf(c.vue?.example, "@surface-one/vue"),
      names: names("vue"),
    },
    react: {
      source: c.react?.example ?? null,
      imports: importOf(c.react?.example, "@surface-one/react"),
      names: names("react"),
      parts: (c.react?.api ?? []).map((s) => ({
        name: s.name,
        selector: "",
        description: s.description,
        props: s.props,
        events: [],
      })),
    },
    native: {
      source: c["react-native"]?.example ?? null,
      imports: native.length
        ? `import { ${native.join(", ")} } from "@surface-one/react-native";`
        : null,
      names: native,
    },
  });
}

write(
  "catalog.json",
  data.components.map((c) => ({
    slug: c.slug,
    name: c.name,
    category: c.category,
    frameworks: ["angular", "vue", "react", "react-native"].filter(
      (key) => key === "angular" || c[key]?.names?.length,
    ),
  })),
);
write(
  "tokens.json",
  JSON.parse(readFileSync(`${DOCS}/catalog/tokens.generated.json`, "utf8")),
);
write(
  "changelog.json",
  JSON.parse(
    readFileSync(`${DOCS}/pages/changelog/changelog.generated.json`, "utf8"),
  ),
);
for (const t of data.templates) write(`templates/${t.slug}.json`, t);
cpSync(
  `${root}packages/tokens/brand`,
  fileURLToPath(new URL("../public/brand/", import.meta.url)),
  {
    recursive: true,
  },
);
console.log(
  `site data: ${data.components.length} components, ${data.templates.length} templates`,
);
