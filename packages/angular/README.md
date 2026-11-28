# @surface-one/angular

Angular 22 components of the SurfaceOne design system. Standalone, OnPush, signal inputs, zoneless
and SSR-friendly. Every element selector starts with `sone-`, every attribute directive with `sone`.

```bash
npm install @surface-one/angular @surface-one/tokens
```

Load the styles (tokens first) in `angular.json`:

```json
"styles": ["@surface-one/tokens", "@surface-one/angular/styles.css"]
```

Each component family is its own entry point, so you only bundle what you import:

```ts
import { SoneButtonDirective } from "@surface-one/angular/button";
import {
  SoneDialogComponent,
  SONE_DIALOG_PARTS,
} from "@surface-one/angular/dialog";
```

Built-in strings use `$localize` — add `@angular/localize`. The markdown entry point needs the
optional peers `marked`, `dompurify` and `@codemirror/*`.

## Mermaid diagrams

`sone-markdown` (and the editor's preview) draws ` ```mermaid ` blocks once the app hands it
Mermaid; without that they stay code blocks. Install `mermaid` (11.15.0 or newer) and add:

```ts
import { provideSoneMermaid } from "@surface-one/angular/markdown";

providers: [provideSoneMermaid(() => import("mermaid"))];
```

Mermaid is loaded when the first diagram is on screen. Flowcharts, sequence, state, entity
relationship and class diagrams, mind maps and timelines are drawn; other kinds, content that is
not allowed and diagrams with mistakes show their source with a note. The source is treated as
untrusted: `securityLevel: "strict"`, no HTML in labels, directives and styling statements
removed, anything that could fetch a file refused, and the SVG cleaned before it is inserted.
Mermaid's configuration is global, so these settings replace an app's own `mermaid.initialize`.
The drawings carry a `<style>` element, so a Content Security Policy has to allow inline styles.

Brand marks for `<sone-logo>` ship in `@surface-one/tokens/brand`; copy them into your assets and call
`provideSoneLogoAssets("/brand/")`.

## License

MIT — see [LICENSE](LICENSE).
