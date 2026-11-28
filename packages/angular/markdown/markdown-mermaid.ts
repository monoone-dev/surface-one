import { InjectionToken, type Provider } from "@angular/core";
import type { SoneMermaidLoader } from "./markdown-diagram-draw";

/** The app's Mermaid loader; without one a ```mermaid block stays a code block. */
export const SONE_MERMAID = new InjectionToken<SoneMermaidLoader>(
  "SONE_MERMAID",
);

/**
 * Draws ```mermaid blocks in every `sone-markdown` (the editor's preview included):
 *
 *   providers: [provideSoneMermaid(() => import("mermaid"))]
 *
 * Install `mermaid` (>= 11.15.0) in the app. The loader runs when the first diagram is on
 * screen, so Mermaid stays in its own chunk.
 */
export function provideSoneMermaid(load: SoneMermaidLoader): Provider {
  return { provide: SONE_MERMAID, useValue: load };
}
