import type { App, InjectionKey } from "vue";

import type { SoneMermaid, SoneMermaidLoader } from "@surface-one/core";

export type { SoneMermaid, SoneMermaidLoader };

export const SONE_MERMAID: InjectionKey<SoneMermaidLoader> =
  Symbol("SONE_MERMAID");

/**
 * Draws ```mermaid blocks in every `SoneMarkdown` of the app:
 * `provideSoneMermaid(app, () => import("mermaid"))`. Install `mermaid` (>= 11.15.0).
 */
export function provideSoneMermaid(app: App, load: SoneMermaidLoader): void {
  app.provide(SONE_MERMAID, load);
}
