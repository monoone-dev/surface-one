import {
  Lexer,
  Marked,
  Parser,
  Renderer,
  type MarkedOptions,
  type Token,
  type TokenizerAndRendererExtension,
  type Tokens,
} from "marked";
import DOMPurify from "dompurify";
import { escapeHtml } from "@surface-one/angular/format";
import {
  CALLOUT_MARK,
  type MarkdownCalloutLabel,
  defaultCalloutLabel,
  markdownCallout,
} from "./markdown-callout";
import type { MarkdownHighlighter } from "./markdown-highlight";
import { SAFE_INLINE_IMAGE } from "./markdown-image";

// The source is UNTRUSTED (model output, pasted text, speech-to-text): raw HTML is escaped
// by default (also closes the one route a remote `<img>`/`<video>` could cause egress), images
// render only from inline `data:` URLs unless a caller's hook narrows that further, and
// everything goes through DOMPurify before Angular's own `[innerHTML]` sanitiser — never
// `bypassSecurityTrust*`-ed.
/**
 * @deprecated Internal helper of `sone-markdown` / `sone-markdown-editor`, not part of the
 * supported API; it will stop being exported in a major release.
 */
export interface MarkdownBlock {
  readonly key: string;
  readonly html: string;
}

/**
 * @deprecated Internal helper of `sone-markdown` / `sone-markdown-editor`, not part of the
 * supported API; it will stop being exported in a major release.
 */
export interface RenderOptions {
  readonly breaks: boolean;
  /** The strings the rendered markup says itself; `$localize`d English by default. */
  readonly labels?: MarkdownLabels;
  /** Colours code blocks: `markdownHighlighter()`, or what `loadMarkdownHighlighter()` gives. */
  readonly highlight?: MarkdownHighlighter | null;
}

/**
 * @deprecated Internal helper of `sone-markdown` / `sone-markdown-editor`, not part of the
 * supported API; it will stop being exported in a major release.
 */
export interface MarkdownLabels {
  /** The alt text of an image written without one. */
  readonly image: string;
  /** What stands in for an image that is not an inline `data:` URL. */
  readonly imageBlocked: (alt: string) => string;
  /** A task box's accessible name. */
  readonly task: string;
  /** The titles of callouts written without one (default: `$localize`d English). */
  readonly callout?: MarkdownCalloutLabel;
}

function canLocalize(): boolean {
  return typeof $localize === "function";
}

function defaultLabels(): MarkdownLabels {
  if (!canLocalize()) {
    return {
      image: "Image",
      imageBlocked: (alt) => `${alt} — image not loaded`,
      task: "Task",
    };
  }
  return {
    image: $localize`:Fallback alt text for an image:Image`,
    imageBlocked: (alt) => $localize`${alt}:alt: — image not loaded`,
    task: $localize`:Checkbox of a task in a note:Task`,
  };
}

/**
 * @deprecated Internal helper of `sone-markdown` / `sone-markdown-editor`, not part of the
 * supported API; it will stop being exported in a major release.
 */
export interface MarkdownOptions extends RenderOptions {
  readonly html?: (raw: string, block: boolean) => string;
  readonly image?: (token: Tokens.Image) => string;
  readonly taskBox?: (checked: boolean) => string;
  readonly externalLinks?: boolean;
  readonly allowAttrs?: readonly string[];
}

function escapeRawHtml(raw: string, block: boolean): string {
  return block ? `<p>${escapeHtml(raw)}</p>` : escapeHtml(raw);
}

function dataUrlImage(
  { href, title, text }: Tokens.Image,
  labels: MarkdownLabels,
): string {
  const rawAlt = text.trim() || labels.image;
  const alt = escapeHtml(rawAlt);
  if (!SAFE_INLINE_IMAGE.test(href)) {
    return `<span class="markdown-image-blocked">${escapeHtml(labels.imageBlocked(rawAlt))}</span>`;
  }
  const t = title ? ` title="${escapeHtml(title)}"` : "";
  return `<img src="${href}" alt="${alt}"${t}>`;
}

// Task boxes are spans, not `<input>` (Angular's `[innerHTML]` sanitiser drops `<input>`);
// named "Task" via aria-label since an id-based aria-labelledby is impossible here.
function readOnlyTaskBox(checked: boolean, labels: MarkdownLabels): string {
  return `<span class="markdown-task-box" role="checkbox" aria-label="${escapeHtml(labels.task)}" aria-checked="${checked ? "true" : "false"}" aria-disabled="true"></span>`;
}

interface CalloutToken extends Tokens.Generic {
  readonly type: "callout";
  readonly name: string;
  readonly title: Token[];
  readonly tokens: Token[];
}

const CALLOUT =
  /^ {0,3}>[ \t]?(\[![a-z]+\][^\n]*)(?:\n|$)((?: {0,3}>[^\n]*(?:\n|$))*)/i;
const HIGHLIGHT = /^==(?=[^\s=])([^\n]*?[^\s=])==(?!=)/;

const callout: TokenizerAndRendererExtension = {
  name: "callout",
  level: "block",
  tokenizer(src) {
    const match = CALLOUT.exec(src);
    const mark = match && CALLOUT_MARK.exec(match[1]);
    if (!match || !mark || !markdownCallout(mark[1], defaultCalloutLabel())) {
      return undefined;
    }
    const body = match[2].replace(/^ {0,3}>[ \t]?/gm, "");
    return {
      type: "callout",
      raw: match[0],
      name: mark[1],
      title: this.lexer.inlineTokens(match[1].slice(mark[0].length).trim(), []),
      tokens: this.lexer.blockTokens(body, []),
    } satisfies CalloutToken;
  },
  childTokens: ["title", "tokens"],
  renderer(token) {
    return (this.parser.renderer as MarkdownRenderer).callout(
      token as CalloutToken,
    );
  },
};

const highlighted: TokenizerAndRendererExtension = {
  name: "highlighted",
  level: "inline",
  start: (src) => {
    const at = src.indexOf("==");
    return at === -1 ? undefined : at;
  },
  tokenizer(src) {
    const match = HIGHLIGHT.exec(src);
    return match
      ? {
          type: "highlighted",
          raw: match[0],
          tokens: this.lexer.inlineTokens(match[1], []),
        }
      : undefined;
  },
  renderer(token) {
    return `<mark>${this.parser.parseInline(token.tokens ?? [])}</mark>`;
  },
};

// An instance of our own, so neither side sees the other's `marked.use()`.
const markdown = new Marked({ extensions: [callout, highlighted] });

function markedOptions(breaks: boolean, renderer?: Renderer): MarkedOptions {
  return {
    ...markdown.defaults,
    async: false,
    gfm: true,
    breaks,
    ...(renderer ? { renderer } : {}),
  };
}

type MarkdownRenderer = Renderer & { callout(token: CalloutToken): string };

function createRenderer(options: MarkdownOptions): Renderer {
  const renderer = new Renderer() as MarkdownRenderer;
  const base = {
    link: renderer.link.bind(renderer),
    table: renderer.table.bind(renderer),
    listitem: renderer.listitem.bind(renderer),
  };
  const html = options.html ?? escapeRawHtml;
  const labels = options.labels ?? defaultLabels();
  const calloutLabel = labels.callout ?? defaultCalloutLabel();
  const taskBox =
    options.taskBox ??
    ((checked: boolean): string => readOnlyTaskBox(checked, labels));

  renderer.html = (token: Tokens.HTML | Tokens.Tag): string =>
    html(token.text, "block" in token && !!token.block);

  if (options.externalLinks ?? true) {
    renderer.link = (token: Tokens.Link): string =>
      base
        .link(token)
        .replace(/^<a /, '<a target="_blank" rel="noopener noreferrer" ');
  }

  renderer.image =
    options.image ?? ((token: Tokens.Image) => dataUrlImage(token, labels));

  renderer.code = ({ text, lang, escaped }: Tokens.Code): string => {
    const language = (lang ?? "").trim().split(/\s+/)[0] ?? "";
    const body = escaped
      ? text
      : (options.highlight?.(text, language) ?? escapeHtml(text));
    const cls = language ? ` class="language-${escapeHtml(language)}"` : "";
    const label = language
      ? `<span class="markdown-code-lang" aria-hidden="true">${escapeHtml(language)}</span>`
      : "";
    return `<div class="markdown-code">${label}<pre><code${cls}>${body}\n</code></pre></div>`;
  };

  renderer.table = (token: Tokens.Table): string =>
    `<div class="markdown-table">${base.table(token)}</div>`;

  // A `<blockquote>`, so an app that styles its own markdown keeps a quote.
  renderer.callout = (token) => {
    const found = markdownCallout(token.name, calloutLabel);
    const { parser } = renderer;
    const title = token.title.length
      ? parser.parseInline(token.title)
      : escapeHtml(found?.title ?? token.name);
    return `<blockquote class="markdown-callout is-${found?.kind ?? "note"}"><p class="markdown-callout-title">${title}</p>${parser.parse(token.tokens)}</blockquote>\n`;
  };

  renderer.checkbox = ({ checked }: Tokens.Checkbox): string =>
    taskBox(!!checked);

  renderer.listitem = (item: Tokens.ListItem): string => {
    if (!item.task) {
      return base.listitem(item);
    }
    const cls = item.checked
      ? "markdown-task task-list-item is-done"
      : "markdown-task task-list-item";
    // Wrap only the item's own text (not a nested list): `text-decoration` on the
    // `<li>` would strike through sub-items too, and cannot be undone by a descendant.
    const split = item.tokens.findIndex((t) => t.type === "list");
    const head = split === -1 ? item.tokens : item.tokens.slice(0, split);
    const tail = split === -1 ? [] : item.tokens.slice(split);
    const parser = renderer.parser;
    return `<li class="${cls}"><span class="markdown-task-text">${parser.parse(head)}</span>${parser.parse(tail)}</li>\n`;
  };
  return renderer;
}

function sanitize(html: string, allowAttrs: readonly string[]): string {
  // Without a DOM (server-side rendering / prerender) DOMPurify cannot run and
  // exposes no `sanitize`. The markup then relies on Angular's own `[innerHTML]`
  // sanitiser, which runs on the server too and keeps only its safe element and
  // attribute allowlist (no style, form or input elements); the browser
  // re-renders through DOMPurify after hydration.
  if (typeof DOMPurify.sanitize !== "function") return html;
  return DOMPurify.sanitize(html, {
    USE_PROFILES: { html: true },
    ADD_ATTR: [
      "role",
      "aria-label",
      "aria-checked",
      "aria-disabled",
      "aria-hidden",
      ...allowAttrs,
    ],
    FORBID_TAGS: ["style", "form", "input", "button", "textarea", "select"],
  });
}

const DEFAULT_ATTRS: readonly string[] = ["target"];

/**
 * @deprecated Internal helper of `sone-markdown` / `sone-markdown-editor`, not part of the
 * supported API; it will stop being exported in a major release.
 */
export function renderMarkdown(
  source: string,
  options: MarkdownOptions,
): string {
  const settings = markedOptions(options.breaks, createRenderer(options));
  return sanitize(
    Parser.parse(Lexer.lex(source, settings), settings),
    options.allowAttrs ?? DEFAULT_ATTRS,
  );
}

interface BlockHistory {
  readonly context: string;
  readonly highlight: MarkdownHighlighter | null;
  readonly blocks: readonly { readonly id: number; readonly text: string }[];
  readonly nextId: number;
}

const historyByCache = new WeakMap<Map<string, string>, BlockHistory>();

/**
 * The blocks' keys: a block keeps its key while its text is unchanged, wherever it moves, and
 * one edited in place keeps it too. So typing or streaming updates only the block it touches.
 */
function blockIds(
  texts: readonly string[],
  before: BlockHistory | undefined,
): { ids: number[]; nextId: number } {
  const old = before?.blocks ?? [];
  let nextId = before?.nextId ?? 0;
  const shared = Math.min(old.length, texts.length);
  let start = 0;
  while (start < shared && old[start].text === texts[start]) start++;
  let tail = 0;
  while (
    tail < shared - start &&
    old[old.length - 1 - tail].text === texts[texts.length - 1 - tail]
  ) {
    tail++;
  }
  const ids = texts.map((_, i) => {
    if (i < start) return old[i].id;
    if (i >= texts.length - tail) return old[i - texts.length + old.length].id;
    return i < old.length - tail ? old[i].id : nextId++;
  });
  return { ids, nextId };
}

/**
 * @deprecated Internal helper of `sone-markdown` / `sone-markdown-editor`, not part of the
 * supported API; it will stop being exported in a major release.
 */
export function renderBlocks(
  source: string,
  options: RenderOptions,
  cache: Map<string, string>,
): MarkdownBlock[] {
  const tokens = Lexer.lex(source, markedOptions(options.breaks));
  const before = historyByCache.get(cache);
  // Reference definitions and the highlighter can change a block without changing its source.
  const context = `${options.breaks ? "b" : "n"}${JSON.stringify(tokens.links)}`;
  const highlight = options.highlight ?? null;
  if (before?.context !== context || before.highlight !== highlight) {
    cache.clear();
  }
  let settings: MarkedOptions | undefined;
  const next = new Map<string, string>();
  const texts: string[] = [];
  for (const token of tokens) {
    if (token.type === "space" || token.type === "def") {
      continue;
    }
    // The blank lines after a block are not part of it: they come and go while one is typed.
    const text = token.raw.replace(/\n+$/, "");
    let html = next.get(text) ?? cache.get(text);
    if (html === undefined) {
      settings ??= markedOptions(options.breaks, createRenderer(options));
      const list = Object.assign([token] as Token[], { links: tokens.links });
      html = sanitize(Parser.parse(list, settings), DEFAULT_ATTRS);
    }
    next.set(text, html);
    texts.push(text);
  }
  const { ids, nextId } = blockIds(texts, before);
  cache.clear();
  for (const [text, html] of next) {
    cache.set(text, html);
  }
  historyByCache.set(cache, {
    context,
    highlight,
    blocks: texts.map((text, i) => ({ id: ids[i], text })),
    nextId,
  });
  return texts.map((text, i) => ({
    key: String(ids[i]),
    html: next.get(text) ?? "",
  }));
}
