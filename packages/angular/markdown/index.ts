// The supported API: the `sone-markdown` / `sone-markdown-editor` components and their
// types (`MarkdownCommand`, `MarkdownImage`, `MarkdownImageResolver`, `inlineDataImage`,
// `MarkdownTextSurface`, `MarkdownTextRect`), and Mermaid diagrams (`provideSoneMermaid`,
// `SONE_MERMAID`, `SoneMermaid`, `SoneMermaidLoader`). The other helpers re-exported below
// are the components' internals, kept exported for compatibility and marked `@deprecated`.
export * from "./markdown-callout";
export * from "./markdown-commands";
export type { SoneMermaid, SoneMermaidLoader } from "./markdown-diagram-draw";
export * from "./markdown-editor.component";
export {
  type MarkdownHighlighter,
  loadMarkdownHighlighter,
  markdownHighlighter,
} from "./markdown-highlight";
export * from "./markdown-image";
export * from "./markdown-indent";
export * from "./markdown-mermaid";
export * from "./markdown-render";
export * from "./markdown-surface";
export * from "./markdown.component";
