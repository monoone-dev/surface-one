---
name: docs-i18n
description: Change or add copy on the SurfaceOne docs site in all nine languages (en, pl, es, it, fr, pt, de, zh, ja). Use for any edit to apps/site/content/**/*.md or apps/site/i18n/locales/*.json — new guide pages, component descriptions, UI labels — and when adding a locale.
---

# Docs copy in nine languages

Two places in `apps/site`, English first and then the other eight:

- `content/<locale>/guide/*.md` and `content/<locale>/components/*.md` — the pages.
- `i18n/locales/<locale>.json` — UI labels, categories, template titles and page metadata.

A page or key missing from a locale fails `npm run build:docs`. The MCP data and `llms.txt` read the
English files. `apps/demos/src/app/i18n` belongs to the unpublished Angular demo app: leave it alone.

## Rules

- Same file names, frontmatter keys, `category`, `order`, headings order and code blocks as English;
  translate only `title` (guide pages), `description` and the prose. Code is never translated.
- A note is a `::note` … `::` block; a live example is `::component-demo{name="<slug>"}`. Headings get
  their anchors automatically.
- Inline markup stays byte-identical: `` `code` ``, `**bold**`, `[label](/path)` (translate the label
  only; paths starting with `/` are localized automatically). Keep `{placeholders}`.
- Never translate: SurfaceOne, IndexOne, MonoOne, Ivy, Storybook, GitHub, Angular, Vue, React,
  shadcn/ui, spartan/ui, Nuxt UI, WAI-ARIA, WCAG, MCP, Surface / Linen / Studio / Paper / Minimalist / Neumorphism, component names.
- Terminology already used: pl „skórka” (skin), „tryb kolorów”; de „Skin”, „Farbmodus”, formal
  „Sie”; zh 皮肤 / 令牌; ja スキン / トークン. Quotes: pl/de „…”, es/it «…», fr « … », pt “…”,
  zh “…”, ja 「…」.
- `a11y.*` labels are read by screen readers — idiomatic, short.
- A new guide page: add `content/<locale>/guide/<slug>.md` in every locale with the next `order`
  (sidebar order); routes, prerendering, sitemap and the MCP `get_docs` tool pick it up.

## Verify

`npm run ai:build`, then `npm run build:docs` and open `/pl/…` and `/ja/…` of the changed page.
