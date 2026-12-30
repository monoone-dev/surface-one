"use client";

import {
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type HTMLAttributes,
  type Ref,
  type ReactElement,
} from "react";

import {
  createDiagramController,
  diagramLabels,
  hasHighlightableCode,
  loadMarkdownHighlighter,
  markdownHighlighter,
  renderBlocks,
  type MarkdownHighlighter,
  type MarkdownLabels,
  type SoneDiagramController,
} from "@surface-one/core";

import { SoneMermaidContext } from "../../context/mermaid";
import { useSoneMessages } from "../../context/messages";
import { cx } from "../../utils/part";

export type SoneMarkdownSize = "default" | "sm";

export interface SoneMarkdownProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "children" | "dangerouslySetInnerHTML"
> {
  /** The markdown to show. Untrusted: raw HTML is escaped, images render only from inline `data:` URLs. */
  readonly source?: string | null;
  /** `sm` for denser surfaces such as side panels. */
  readonly size?: SoneMarkdownSize;
  /** Single newlines become line breaks (GitHub comments style). Default `true`. */
  readonly breaks?: boolean;
  readonly ref?: Ref<HTMLElement>;
}

const subscribe = (): (() => void) => () => undefined;

/** `true` once in the browser; `false` on the server and while hydrating. */
function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

/**
 * `<sone-markdown>` — read-only markdown, rendered block by block and sanitized with
 * DOMPurify. Without a DOM there is no sanitizer, so the server renders the empty host
 * and the browser fills it in after hydration. With a Mermaid loader
 * (`<SurfaceOneProvider mermaid>`), ```mermaid blocks are drawn as diagrams.
 */
export function SoneMarkdown({
  source,
  size = "default",
  breaks = true,
  className,
  ref,
  ...rest
}: SoneMarkdownProps): ReactElement {
  const messages = useSoneMessages();
  const hydrated = useHydrated();
  const labels = useMemo<MarkdownLabels>(
    () => ({
      image: messages.markdownImage,
      imageBlocked: messages.markdownImageBlocked,
      task: messages.markdownTask,
      callout: messages.markdownCallout,
    }),
    [
      messages.markdownImage,
      messages.markdownImageBlocked,
      messages.markdownTask,
      messages.markdownCallout,
    ],
  );
  // A fresh cache whenever the labels change: the cached HTML has them baked in.
  // eslint-disable-next-line react-hooks/exhaustive-deps -- labels is the cache key, not an input
  const cache = useMemo(() => new Map<string, string>(), [labels]);
  // The syntax highlighter is loaded by the first code block it can colour.
  const [highlight, setHighlight] = useState<MarkdownHighlighter | null>(() =>
    markdownHighlighter(),
  );
  const blocks = useMemo(
    () =>
      hydrated
        ? renderBlocks(source ?? "", { breaks, labels, highlight }, cache)
        : [],
    [hydrated, source, breaks, labels, highlight, cache],
  );
  const wantsHighlight = !highlight && hasHighlightableCode(blocks);
  useEffect(() => {
    if (!wantsHighlight) return;
    let gone = false;
    loadMarkdownHighlighter().then(
      (loaded) => {
        if (!gone) setHighlight(() => loaded);
      },
      // Offline: the code stays plain.
      () => undefined,
    );
    return () => {
      gone = true;
    };
  }, [wantsHighlight]);

  const load = useContext(SoneMermaidContext);
  const host = useRef<HTMLElement | null>(null);
  const diagrams = useRef<SoneDiagramController | null>(null);
  const strings = useMemo(() => diagramLabels(messages), [messages]);
  useEffect(() => {
    if (!load || !host.current) return;
    diagrams.current ??= createDiagramController(host.current);
    diagrams.current.sync({ load, labels: strings });
  }, [load, blocks, strings]);
  useEffect(
    () => () => {
      diagrams.current?.destroy();
      diagrams.current = null;
    },
    [],
  );
  const setHost = useCallback(
    (element: HTMLElement | null) => {
      host.current = element;
      if (typeof ref === "function") return ref(element);
      if (ref) ref.current = element;
    },
    [ref],
  );

  return createElement(
    "sone-markdown",
    {
      "data-slot": "markdown",
      "data-size": size,
      ref: setHost,
      ...rest,
      className: cx("markdown", className),
    },
    blocks.map((block) => (
      <div
        key={block.key}
        className="markdown-block"
        dangerouslySetInnerHTML={{ __html: block.html }}
      />
    )),
  );
}
