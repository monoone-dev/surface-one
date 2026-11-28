// What a ```mermaid block may contain before Mermaid sees it. The source is UNTRUSTED (a
// model wrote it, possibly steered by what was said or shown in a recording), and Mermaid
// can load images while it measures a diagram, before any output could be cleaned. So the
// check runs on the source: anything that could fetch or inject is refused, and the
// directives, front matter and styling statements that would configure Mermaid or write CSS
// are removed. Framework- and DOM-free: the web packages and React Native share it.

/** The diagram families that are drawn. Charts of numbers and `gantt` are not. */
export type SoneDiagramType =
  "flowchart" | "sequence" | "state" | "mindmap" | "er" | "class" | "timeline";

/**
 * Why a diagram stays code: `unsupported` (not one of the drawn types), `blocked` (content
 * that is not allowed), `error` (Mermaid cannot draw it), `unavailable` (the renderer
 * could not be loaded or there is none).
 */
export type SoneDiagramProblem =
  "unsupported" | "blocked" | "error" | "unavailable";

/** The colours and type a diagram is drawn with. Colours are `#rrggbb` or `rgb[a]()`. */
export interface SoneDiagramTheme {
  readonly dark: boolean;
  readonly fontFamily: string;
  /** In CSS pixels. */
  readonly fontSize: number;
  /** The surface behind the diagram. */
  readonly background: string;
  /** The fill of nodes, actors and boxes. */
  readonly node: string;
  readonly nodeBorder: string;
  readonly text: string;
  /** Edges, arrows and lifelines. */
  readonly line: string;
  /** The fill of groups and activations. */
  readonly group: string;
  readonly note: string;
  readonly noteBorder: string;
  /** Section colours (mind map branches, timeline periods). */
  readonly series: readonly string[];
  /** The same sections as fills that carry `text`. */
  readonly seriesFill: readonly string[];
}

/** The strings a diagram says itself. */
export interface SoneDiagramLabels {
  readonly types: Readonly<Record<SoneDiagramType, string>>;
  /** The text alternative: the diagram's type and what is written in it. */
  readonly description: (type: string, content: string) => string;
  /** The summary of the disclosure holding the source of a drawn diagram. */
  readonly source: string;
  readonly scrollHint: string;
  readonly unsupported: (kind: string) => string;
  readonly blocked: string;
  readonly error: string;
  readonly unavailable: string;
}

export const SONE_DIAGRAM_LABELS_EN: SoneDiagramLabels = {
  types: {
    flowchart: "Flowchart",
    sequence: "Sequence diagram",
    state: "State diagram",
    mindmap: "Mind map",
    er: "Entity relationship diagram",
    class: "Class diagram",
    timeline: "Timeline",
  },
  description: (type, content) => `${type}: ${content}`,
  source: "Diagram source",
  scrollHint: "Scroll the diagram horizontally",
  unsupported: (kind) =>
    `Diagrams of the “${kind}” kind are not drawn. The source is shown below.`,
  blocked:
    "This diagram uses content that is not allowed, so it is not drawn. The source is shown below.",
  error: "This diagram could not be drawn. The source is shown below.",
  unavailable:
    "The diagram renderer is not available. The source is shown below.",
};

/** What a problem says to the reader. */
export function diagramProblemMessage(
  problem: SoneDiagramProblem,
  kind: string,
  labels: SoneDiagramLabels,
): string {
  return problem === "unsupported" ? labels.unsupported(kind) : labels[problem];
}

export type SoneDiagramSource =
  | {
      readonly status: "ok";
      readonly type: SoneDiagramType;
      readonly keyword: string;
      /** What Mermaid is given. */
      readonly code: string;
    }
  | {
      readonly status: "unsupported" | "blocked" | "error";
      readonly type: SoneDiagramType | null;
      readonly keyword: string;
      readonly code: "";
    };

/** Longer sources are not drawn (Mermaid lays out on the main thread). */
export const SONE_DIAGRAM_MAX_LENGTH = 20_000;

const TYPES: Readonly<Record<string, SoneDiagramType>> = {
  flowchart: "flowchart",
  graph: "flowchart",
  sequenceDiagram: "sequence",
  stateDiagram: "state",
  "stateDiagram-v2": "state",
  mindmap: "mindmap",
  erDiagram: "er",
  classDiagram: "class",
  "classDiagram-v2": "class",
  timeline: "timeline",
};

const FRONT_MATTER = /^\s*---[^\S\n]*\n[\s\S]*?\n[^\S\n]*---[^\S\n]*(?:\n|$)/;
const DIRECTIVE = /%%\{[\s\S]*?\}%%/g;
const COMMENT = /^[^\S\n]*%%(?!\{)[^\n]*(?:\n|$)/gm;
/** `classDef`, `style` and `linkStyle` statements: the theme owns every colour. */
const STYLE_STATEMENT =
  /^[^\S\n]*(?:classDef[^\S\n]+[\w,-]+|style[^\S\n]+[\w,-]+|linkStyle[^\S\n]+(?:default|[\d, ]+))[^\S\n]+(?:interpolate[^\S\n]+\w+[^\S\n]+)?[\w-]+[^\S\n]*:[^\n]*(?:\n|$)/gm;
const STYLED_TYPES: ReadonlySet<SoneDiagramType> = new Set([
  "flowchart",
  "state",
  "er",
  "class",
]);

/** The only keys a `@{ … }` block may set: no `img`, no `icon`. */
const SHAPE_ENTRY =
  /^\s*(["']?)(?:shape|label|type|animate|curve)\1\s*:\s*(?:"[^"\\{}<]*"|[\w-]+)\s*$/;
/** Entries are split on the commas and newlines outside quotes. */
const SHAPE_PARTS = /(?:"[^"]*"|[^,\n"])+/g;

function shapeBlocksAllowed(code: string): boolean {
  let from = code.indexOf("@{");
  while (from !== -1) {
    const to = code.indexOf("}", from);
    if (to === -1) return false;
    const body = code.slice(from + 2, to);
    if (body.split('"').length % 2 === 0) return false;
    const parts = body.match(SHAPE_PARTS) ?? [];
    if (parts.some((part) => part.trim() !== "" && !SHAPE_ENTRY.test(part))) {
      return false;
    }
    from = code.indexOf("@{", to);
  }
  return true;
}

/** Anything that can make the browser fetch, or turn a label into markup. */
function isBlocked(code: string, type: SoneDiagramType): boolean {
  // `<br>` and `<<interface>>` are Mermaid syntax; any other tag opening is refused.
  const tags = code.replace(/<br\s*\/?>/gi, " ").replace(/<<[\w -]*>>/g, " ");
  if (/<[a-z!?/]/i.test(tags)) return true;
  if (/url\(|image-set\(|@import|!\[|\$\$|%%\{/i.test(code)) return true;
  // CSS escapes could spell any of the above inside a style that was not removed.
  if (/classDef|linkStyle|\bstyle\b/.test(code) && code.includes("\\")) {
    return true;
  }
  // Actor `properties` / `details` load an icon from a URL or read the page.
  if (
    type === "sequence" &&
    /(?:^|[\n;])\s*(?:properties|details)\s/i.test(code)
  ) {
    return true;
  }
  return !shapeBlocksAllowed(code);
}

/** Reads a ```mermaid block: what it is, whether it may be drawn, and the code to draw. */
export function readDiagramSource(source: string): SoneDiagramSource {
  let code = source
    .replace(/\r\n?/g, "\n")
    .replace(FRONT_MATTER, "")
    .replace(DIRECTIVE, "")
    .replace(COMMENT, "")
    .trim();
  const keyword = (code.split(/[\s;]/, 1)[0] ?? "").slice(0, 40);
  const type = Object.hasOwn(TYPES, keyword) ? TYPES[keyword]! : null;
  const problem = (
    status: "unsupported" | "blocked" | "error",
  ): SoneDiagramSource => ({ status, type, keyword, code: "" });
  if (!keyword) return problem("error");
  if (!type) return problem("unsupported");
  if (code.length > SONE_DIAGRAM_MAX_LENGTH) return problem("blocked");
  if (STYLED_TYPES.has(type)) code = code.replace(STYLE_STATEMENT, "").trim();
  if (isBlocked(code, type)) return problem("blocked");
  return { status: "ok", type, keyword, code };
}
