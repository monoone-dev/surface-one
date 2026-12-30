// Syntax colours for code blocks, shared by the renderer and the live editor (and their Vue and
// React twins). highlight.js is loaded the first time a page shows a block in a language it knows;
// until then, and for any other language, the code is shown plain. No Angular import.

/** Coloured HTML (`<span class="hljs-…">`, escaped) for `code`, or `null` to keep it plain. */
export type MarkdownHighlighter = (
  code: string,
  language: string,
) => string | null;

/** Longer blocks stay plain: colouring them would block typing. */
const MAX_CHARS = 50_000;
const CACHE_LIMIT = 100;
/** Drawn as diagrams, or prose on purpose. */
const PLAIN = new Set(["mermaid", "text", "txt", "plaintext", "plain"]);

let highlighter: MarkdownHighlighter | null = null;
let loading: Promise<MarkdownHighlighter> | null = null;

async function load(): Promise<MarkdownHighlighter> {
  const [
    { default: hljs },
    { default: dart },
    { default: dockerfile },
    { default: nginx },
    { default: powershell },
    { default: scala },
  ] = await Promise.all([
    import("highlight.js/lib/common"),
    import("highlight.js/lib/languages/dart"),
    import("highlight.js/lib/languages/dockerfile"),
    import("highlight.js/lib/languages/nginx"),
    import("highlight.js/lib/languages/powershell"),
    import("highlight.js/lib/languages/scala"),
  ]);
  // An instance of our own: the app may register other languages on the shared one.
  const own = hljs.newInstance();
  for (const name of hljs.listLanguages()) {
    const definition = hljs.getLanguage(name)?.rawDefinition;
    if (definition) own.registerLanguage(name, definition);
  }
  own.registerLanguage("dart", dart);
  own.registerLanguage("dockerfile", dockerfile);
  own.registerLanguage("nginx", nginx);
  own.registerLanguage("powershell", powershell);
  own.registerLanguage("scala", scala);
  own.registerAliases(["vue", "svelte", "astro"], { languageName: "xml" });
  own.registerAliases(["jsonc", "json5"], { languageName: "json" });

  const cache = new Map<string, string>();
  return (code, language) => {
    const name = language.toLowerCase();
    if (
      code.length > MAX_CHARS ||
      PLAIN.has(name) ||
      !name ||
      !own.getLanguage(name)
    ) {
      return null;
    }
    const key = `${name}\n${code}`;
    let html = cache.get(key);
    if (html === undefined) {
      html = own.highlight(code, {
        language: name,
        ignoreIllegals: true,
      }).value;
      if (cache.size >= CACHE_LIMIT) {
        cache.delete(cache.keys().next().value as string);
      }
      cache.set(key, html);
    }
    return html;
  };
}

/** The highlighter, once `loadMarkdownHighlighter` has finished; `null` before. */
export function markdownHighlighter(): MarkdownHighlighter | null {
  return highlighter;
}

/** Loads the syntax highlighter (once); pass it to `renderMarkdown` as `highlight`. */
export function loadMarkdownHighlighter(): Promise<MarkdownHighlighter> {
  loading ??= load().then(
    (loaded) => (highlighter = loaded),
    (error: unknown) => {
      // A failed chunk (offline): the code stays plain and the next block tries again.
      loading = null;
      throw error;
    },
  );
  return loading;
}

/** Whether `language` could be coloured, so the highlighter is worth loading. */
export function isHighlightable(language: string): boolean {
  return language !== "" && !PLAIN.has(language.toLowerCase());
}

/** Whether a rendered block holds code to colour. */
export function hasHighlightableCode(
  blocks: readonly { readonly html: string }[],
): boolean {
  return blocks.some((block) =>
    [...block.html.matchAll(/<code class="language-([^"]*)"/g)].some(
      ([, language]) => isHighlightable(language),
    ),
  );
}

export interface HighlightedRange {
  readonly from: number;
  readonly to: number;
  readonly className: string;
}

const PIECE =
  /<span class="([^"]*)">|<\/span>|&(?:amp|lt|gt|quot|#x27);|[^<&]+/g;

/** The coloured ranges of a highlighter's HTML, as offsets into its source. */
export function highlightedRanges(html: string): HighlightedRange[] {
  const ranges: HighlightedRange[] = [];
  const open: { from: number; className: string }[] = [];
  let at = 0;
  for (const [piece, className] of html.matchAll(PIECE)) {
    if (className !== undefined) {
      open.push({ from: at, className });
    } else if (piece === "</span>") {
      const span = open.pop();
      if (span && at > span.from) ranges.push({ ...span, to: at });
    } else {
      at += piece.startsWith("&") ? 1 : piece.length;
    }
  }
  return ranges;
}
