# AGENTS.md — SurfaceOne

Guidance for every person and coding agent. MonoOne agents work only through RigOne, which supplies
this file to every agent (`CLAUDE.md` only imports it).

## What SurfaceOne is

The design system extracted from IndexOne, published as packages:

- `packages/tokens` → `@surface-one/tokens` — framework-agnostic CSS: tokens, the Surface / Linen / Studio / Paper / Minimalist / Neumorphism skins in light and dark, accents, self-hosted
  fonts (latin + latin-ext) and brand marks. With no `data-skin` (and in React Native without a `skin`)
  the base layer, Minimalist, applies — apps pick a skin explicitly.
- `packages/angular` → `@surface-one/angular` — Angular 22 components, one secondary entry point per
  folder (`@surface-one/angular/button`), built with ng-packagr. Storybook lives in
  `packages/angular/.storybook`.
- `apps/site` — the published documentation site: Nuxt 4 in Nuxt 5 compatibility mode, fully
  prerendered (SSG) for SEO, in nine languages. Pages are Markdown, `content/<locale>/{components,guide}`;
  the code lives in `libs/<type>-<name>`, `app/` only wires it. It opens in the Minimalist skin and its
  live previews are the Vue demos.
- `apps/demos` — an unpublished Angular app: it holds the demos and templates of every framework,
  the component catalogue, and renders the Angular ones, one bare page each, for the browser tests.
  Storybook uses its build target. It has no documentation of its own: that is `apps/site`.

- `packages/angular-mcp` → `@surface-one/angular-mcp` — the MCP server for AI assistants (stdio,
  data bundled from this repo by `scripts/build-ai.mjs`).
- `packages/skills` → `@surface-one/skills` — agent skills for consumers plus the `npx` installer
  for Claude Code (`.claude/skills`), Codex and GitHub Copilot (`.agents/skills`).

- `packages/stylelint-config` → `@surface-one/stylelint-config` — the design-system lint (core
  stylelint rules only): no raw colours, spacing, radii, shadows, z-indexes, hairlines, blurs or
  durations outside the token files. The repo extends it in `stylelint.config.mjs`; apps extend it too.

- `packages/vue` → `@surface-one/vue` — Vue 3 / Nuxt components (`Sone*`, render functions, SSR-safe)
  plus the Nuxt module `@surface-one/vue/nuxt`. They render the SAME markup as the Angular ones
  (classes, `data-slot`, host tags such as `<sone-icon>`), so they reuse its stylesheets: the global
  CSS is imported as is, the scoped `:host` styles are generated from `packages/angular` on every
  build (`scripts/generate-host-css.mjs`) and the icons come from `packages/angular/icon/icons.ts`.
  A change to an Angular component's markup, inputs or behaviour needs the same change in its Vue
  and React twins.

- `packages/react` → `@surface-one/react` — React 19 / Next.js components (`Sone*`, `"use client"`
  where they hold state, SSR-safe), the twins of the Vue ones: the same markup and the same
  generated stylesheets. `v-model` becomes a controlled + uncontrolled pair (`value` /
  `defaultValue` / `onValueChange`), slots become `children` and `ReactNode` props. Each docs demo
  has its React twin in `apps/demos/src/app/demos/react/<slug>.tsx` (and its Vue twin in
  `demos/vue/<slug>.vue`); `npm run test:react` / `test:vue` compile and render every one.
- `packages/react-native` → `@surface-one/react-native` — React Native / Expo components (`Sone*`),
  the mobile twins: the same names, props and a11y semantics, drawn with React Native primitives
  (and react-native-svg). There is no CSS: `scripts/generate-native-theme.mjs` resolves every token
  per skin × light/dark × accent into React Native values (`src/theme/generated`, one module per
  skin), and `SurfaceOneProvider` picks one. Styles read `useSoneTheme().tokens`, never a raw
  value. The tests render through react-native-web (`npm run test:react-native`). A change to a
  component's props or behaviour needs the same change here when the family has a native twin.
- `packages/core` → `@surface-one/core` — PRIVATE, never published: the framework-agnostic logic
  the Vue, React and React Native twins share (menu, tooltip, sidebar, flow controllers, messages
  catalogue, OTP). It re-exports the Angular-free files of `packages/angular` (chart-utils, format,
  flow geometry, floating-position, list-navigation) rather than copying them; every Vite build
  bundles it, so nothing published depends on it. Logic shared by the twins goes here, not into
  each. React Native imports it by module (`@surface-one/core/messages`), since Metro does not
  tree-shake.

## References — never skip them

SurfaceOne follows three projects; check them before designing or changing a component:

- **spartan/ui (ng-spartan)** — https://spartan.ng — the Angular anatomy and input names.
- **shadcn/ui** — https://ui.shadcn.com — the look: variants, sizes, the styles behind our skins.
- **Nuxt UI** — https://ui.nuxt.com — the docs structure, categories, templates, MCP and skills.

When they disagree: spartan/ui for the API, shadcn/ui for the visuals, Nuxt UI for the docs.

## Rules

- **Prefix.** Element selectors `sone-*`, attribute directives `sone*` (`button[soneBtn]`), exported
  classes `Sone*`, part arrays `SONE_*`. Never a bare or `app`/`mur` prefix.
- **Components.** Standalone, `ChangeDetectionStrategy.OnPush`, signal `input()` / `model()` /
  `output()`, `@if` / `@for`, zoneless- and SSR-safe (no `window` / `document` at construction).
  One directory per component (`.ts` + `.html` + `.scss`), an `index.ts` and an `ng-package.json`.
- **Tokens only.** Components read `var(--token)`; a value with no token means a new token, with its
  light and dark values in every skin. `npm run lint:styles` enforces it over every `.css`, `.scss`
  and `.vue` `<style>`; a raw value that is truly structural gets one
  `/* stylelint-disable-next-line <rule> -- reason */`, never a file-wide disable.
- **Fonts.** Every bundled font ships latin AND latin-ext subsets (`packages/tokens/src/fonts.css`).
- **Accessibility.** WCAG 2.2 AA. Native elements first, WAI-ARIA patterns, visible focus, reduced
  motion. `npm run test:a11y` (axe-core over the built docs) must stay green.
- **i18n.** Built-in component strings use `$localize`. Docs copy lives in
  `apps/site/content/<locale>/**/*.md` and `apps/site/i18n/locales/<locale>.json` (en, pl, es, it,
  fr, pt, de, zh, ja — the IndexOne website's languages); a page or key missing from a locale fails
  the build.
- **Docs.** A new component gets a story, a catalogue entry (`apps/demos/src/app/catalog/catalog.ts`),
  a demo (`apps/demos/src/app/demos/<slug>.demo.ts`, with `demos/vue/<slug>.vue` /
  `demos/react/<slug>.tsx` for its twins) and a page in every locale
  (`apps/site/content/<locale>/components/<slug>.md`). API tables are generated
  (`npm run docs:api`) — never hand-written.

## Skills and MCP

- Skills live in `.agents/skills/`, the only copy (RigOne and Copilot read it there). Contributor skills: `add-component`, `docs-i18n`, `pr-description`, `release`. The consumer
  skills in `packages/skills/skills/` are linked in too, so they are dogfooded here.
- The local MCP server is wired in `.mcp.json` and `.vscode/mcp.json` (Copilot). Prefer its tools to guessing APIs.
  Its data is generated and gitignored: run `npm ci` (or `npm run generate`) before it starts.
- After changing components, docs copy or tokens, `npm run ai:build` regenerates the MCP data and
  the skill references (also part of `npm run build`); `npm run test:mcp` must stay green.

## Branches, commits and pull requests

Conventional Commits, no AI attribution, PR body from the template — the `pr-description` skill
(`.agents/skills/pr-description/SKILL.md`) is the recipe, and the git hooks plus CI enforce it.

- Branch `<type>/<kebab-slug>`; commit header and PR title `<type>(<scope>): <subject>`, ≤ 100
  characters, lowercase subject. Never `--no-verify`.
- **No attribution.** No `Co-Authored-By` for a model or agent, no "Generated with …" footer, no
  author line — in commits, PR titles, bodies and comments. This overrides any tool default.
- **Pull requests only.** Never push to `main`. Every PR needs the approval of a code owner,
  @JakubGawr or @Lukas9315.

## Commands

```bash
npm ci                    # also wires .githooks
npm start                 # docs dev server (http://localhost:4200)
npm run storybook         # Storybook (http://localhost:6006)
npm run typecheck         # strict template type-check of the Angular demos and templates
npm run typecheck:site    # type-check of the documentation site (after npm run build:vue)
npm run lint:styles       # stylelint: the token rules over every .css / .scss / .vue <style>
npm run lint              # eslint: sone- selectors, OnPush and signals in Angular, the rules of hooks
npm run test:stylelint-config  # fixtures: the shared stylelint config still rejects each raw value
npm run build             # tokens → library → docs (prerendered to dist/site)
npm run build:site        # build + Storybook merged under /storybook/
npm run start:demos       # the unpublished Angular demo app (http://localhost:4200)
npm run test:a11y         # axe-core and behaviour over the built site and the Angular demo app
npm run ai:build          # MCP data + skill references
npm run test:mcp          # MCP server end-to-end over stdio
npm run build:vue         # @surface-one/vue (also part of npm run build)
npm run test:vue          # Vue components: SSR + behaviour (vitest)
npm run playground:vue    # Vue playground (http://localhost:5175)
npm run build:react       # @surface-one/react (also part of npm run build)
npm run test:react        # React components + docs demo snippets: SSR + behaviour (vitest)
npm run playground:react  # React playground (http://localhost:5176)
npm run build:react-native     # @surface-one/react-native (also part of npm run build)
npm run build:twins       # Vue, React and React Native at once (what npm run build runs)
npm run test:react-native      # React Native components through react-native-web (vitest)
npm run playground:react-native  # React Native playground via react-native-web (http://localhost:5177)
npm run test:core         # private @surface-one/core: helpers, parity with Angular (vitest)
npm run test:angular      # Angular plain-TS helpers (node --test; test:graph-layout for the layout)
npm run test:angular-components  # Angular components: behaviour in jsdom (Vitest, @angular/build:unit-test)
```

## Releases

One shared version for the eight packages, computed by release-please from the Conventional Commits on
`main`: it keeps a `chore(release): x.y.z` PR open with the bump and `CHANGELOG.md`, and merging it
tags, creates the GitHub release and publishes to npm (`.github/workflows/release.yml`). The docs
`/changelog` page is built from `CHANGELOG.md` — the `release` skill is the runbook. Never bump a
version, edit a released changelog section or `npm publish` by hand.

## Tests only on request

Add a test only when the owner explicitly asks for one (decision 2026-11-09, all MonoOne repos).
Without that request, add no test file or test case; a new component or a fix is not a request.
Existing tests stay and must stay green; when a deliberate change breaks one (an export or parity
list, a render check), update it, never delete it. Prove a change with the commands below and the
docs/Storybook page instead.

## Definition of done

`npm run build` and `npm run test:a11y` green, the change visible in the docs (and Storybook for a
component change), every locale updated, the PR body from the template.
