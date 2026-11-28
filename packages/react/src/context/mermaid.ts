"use client";

import { createContext } from "react";

import type { SoneMermaid, SoneMermaidLoader } from "@surface-one/core";

export type { SoneMermaid, SoneMermaidLoader };

/**
 * `() => import("mermaid")`: draws ```mermaid blocks in every `SoneMarkdown` below. Set it
 * with `<SurfaceOneProvider mermaid={loadMermaid}>` (keep the function stable) or this
 * context's provider, and install `mermaid` (>= 11.15.0). `null`: they stay code blocks.
 */
export const SoneMermaidContext = createContext<SoneMermaidLoader | null>(null);
