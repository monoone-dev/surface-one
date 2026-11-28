// Draws a checked diagram source (markdown-diagram-source.ts) with a Mermaid the app hands
// in: `securityLevel: "strict"`, labels as SVG text (no HTML), the theme's colours, and an
// SVG that is cleaned once more before it reaches the page. Needs a DOM; framework-free.
// The library never imports Mermaid itself, so it stays out of every bundle that does not
// ask for it.
import DOMPurify from "dompurify";

import {
  SONE_DIAGRAM_MAX_LENGTH,
  type SoneDiagramTheme,
} from "./markdown-diagram-source";

/** The part of the `mermaid` API (>= 11.15.0) the diagrams use. */
export interface SoneMermaid {
  initialize(config: object): void;
  render(
    id: string,
    text: string,
    container?: Element,
  ): Promise<{ svg: string }>;
}

/** `() => import("mermaid")`: called on the first diagram, so Mermaid loads lazily. */
export type SoneMermaidLoader = () => Promise<
  SoneMermaid | { readonly default: SoneMermaid }
>;

export interface SoneDrawnDiagram {
  /** The cleaned SVG. Every id in it starts with `id`. */
  readonly markup: string;
  readonly id: string;
  /** What the diagram says, for its text alternative; may be empty. */
  readonly content: string;
}

const loaded = new WeakMap<SoneMermaidLoader, Promise<SoneMermaid>>();

/** Loads Mermaid once per loader; a failed load is tried again next time. */
export function loadMermaid(load: SoneMermaidLoader): Promise<SoneMermaid> {
  let mermaid = loaded.get(load);
  if (!mermaid) {
    mermaid = load().then((module) =>
      "default" in module ? module.default : module,
    );
    loaded.set(load, mermaid);
    mermaid.catch(() => loaded.delete(load));
  }
  return mermaid;
}

function themeVariables(t: SoneDiagramTheme): Record<string, unknown> {
  const variables: Record<string, unknown> = {
    darkMode: t.dark,
    fontFamily: t.fontFamily,
    fontSize: `${t.fontSize}px`,
    background: t.background,
    primaryColor: t.node,
    primaryTextColor: t.text,
    primaryBorderColor: t.nodeBorder,
    secondaryColor: t.group,
    secondaryTextColor: t.text,
    secondaryBorderColor: t.nodeBorder,
    tertiaryColor: t.group,
    tertiaryTextColor: t.text,
    tertiaryBorderColor: t.nodeBorder,
    lineColor: t.line,
    textColor: t.text,
    titleColor: t.text,
    mainBkg: t.node,
    nodeBorder: t.nodeBorder,
    nodeTextColor: t.text,
    clusterBkg: t.group,
    clusterBorder: t.nodeBorder,
    defaultLinkColor: t.line,
    edgeLabelBackground: t.background,
    // Sequence
    actorBkg: t.node,
    actorBorder: t.nodeBorder,
    actorTextColor: t.text,
    actorLineColor: t.line,
    signalColor: t.line,
    signalTextColor: t.text,
    labelBoxBkgColor: t.node,
    labelBoxBorderColor: t.nodeBorder,
    labelTextColor: t.text,
    loopTextColor: t.text,
    noteBkgColor: t.note,
    noteBorderColor: t.noteBorder,
    noteTextColor: t.text,
    activationBkgColor: t.group,
    activationBorderColor: t.nodeBorder,
    sequenceNumberColor: t.background,
    // State, class, entity relationship
    stateBkg: t.node,
    stateLabelColor: t.text,
    transitionColor: t.line,
    transitionLabelColor: t.text,
    compositeBackground: t.background,
    compositeTitleBackground: t.group,
    compositeBorder: t.nodeBorder,
    altBackground: t.group,
    specialStateColor: t.line,
    innerEndBackground: t.nodeBorder,
    classText: t.text,
    relationColor: t.line,
    relationLabelColor: t.text,
    relationLabelBackground: t.background,
    attributeBackgroundColorOdd: t.node,
    attributeBackgroundColorEven: t.group,
    rowOdd: t.node,
    rowEven: t.group,
    // The mind map's centre
    git0: t.group,
    gitBranchLabel0: t.text,
  };
  for (let i = 0; i < 12; i++) {
    const line = t.series[i % t.series.length] ?? t.line;
    const fill = t.seriesFill[i % t.seriesFill.length] ?? t.node;
    variables[`cScale${i}`] = fill;
    variables[`cScaleLabel${i}`] = t.text;
    variables[`cScaleInv${i}`] = line;
    variables[`cScalePeer${i}`] = line;
  }
  return variables;
}

/**
 * The whole Mermaid configuration. Diagram directives and front matter are removed from
 * the source, and `secure` keeps them from changing any of this should one slip through.
 */
export function diagramMermaidConfig(
  theme: SoneDiagramTheme,
): Record<string, unknown> {
  const natural = { useMaxWidth: false };
  const font = theme.fontSize;
  return {
    startOnLoad: false,
    securityLevel: "strict",
    suppressErrorRendering: true,
    htmlLabels: false,
    maxTextSize: SONE_DIAGRAM_MAX_LENGTH,
    maxEdges: 300,
    logLevel: "fatal",
    secure: [
      "secure",
      "securityLevel",
      "startOnLoad",
      "maxTextSize",
      "maxEdges",
      "suppressErrorRendering",
      "htmlLabels",
      "flowchart",
      "class",
      "theme",
      "themeVariables",
      "themeCSS",
      "look",
      "fontFamily",
      "altFontFamily",
      "dompurifyConfig",
      "layout",
    ],
    theme: "base",
    look: "classic",
    darkMode: theme.dark,
    fontFamily: theme.fontFamily,
    themeVariables: themeVariables(theme),
    // What the theme variables do not reach: the timeline's title, axis and events, and
    // the hollow end of an entity relationship.
    themeCSS: [
      `marker circle { fill: ${theme.background}; }`,
      ".eventWrapper { filter: none; }",
      `.lineWrapper line { stroke: ${theme.line}; stroke-width: 1.5px; }`,
      `text[font-size="4ex"] { font-size: ${font + 3}px; }`,
    ].join(" "),
    flowchart: { ...natural, htmlLabels: false },
    // Compact actors, named once at the top, in the text size of the note.
    sequence: {
      ...natural,
      mirrorActors: false,
      width: 128,
      height: 44,
      actorMargin: 48,
      messageMargin: 32,
      actorFontSize: font,
      messageFontSize: font,
      noteFontSize: font,
      actorFontFamily: theme.fontFamily,
      messageFontFamily: theme.fontFamily,
      noteFontFamily: theme.fontFamily,
    },
    state: natural,
    mindmap: natural,
    er: natural,
    class: { ...natural, htmlLabels: false },
    timeline: { ...natural, leftMargin: 16 },
  };
}

const EXTERNAL_URL = /url\(\s*(?!["']?#)|image-set\(|@import/i;

function scrubCss(css: string): string {
  return css
    .replace(/@import[^;]*;?/gi, "")
    .replace(/@font-face\s*\{[^}]*\}/gi, "")
    .replace(/image-set\([^)]*\)/gi, "none")
    .replace(/url\(\s*(?!["']?#)[^)]*\)/gi, "none");
}

/** Scripts, HTML, links, images and every reference outside the drawing are dropped. */
export function sanitizeDiagramSvg(markup: string): SVGSVGElement | null {
  const fragment = DOMPurify.sanitize(markup, {
    USE_PROFILES: { svg: true, svgFilters: true },
    ADD_ATTR: ["dominant-baseline"],
    FORBID_TAGS: [
      "a",
      "image",
      "feImage",
      "foreignObject",
      "script",
      "animate",
      "animateMotion",
      "animateTransform",
      "set",
    ],
    RETURN_DOM_FRAGMENT: true,
  });
  const svg = fragment.querySelector("svg");
  if (!svg) return null;
  for (const element of [svg, ...svg.querySelectorAll("*")]) {
    for (const { name, value } of [...element.attributes]) {
      const key = name.toLowerCase();
      if (
        key.startsWith("on") ||
        (key.endsWith("href") && !value.startsWith("#")) ||
        EXTERNAL_URL.test(value)
      ) {
        element.removeAttribute(name);
      }
    }
    if (element.localName === "style") {
      element.textContent = scrubCss(element.textContent ?? "");
    }
  }
  return svg;
}

const oneLine = (text: string | null | undefined): string =>
  (text ?? "").replace(/\s+/g, " ").trim();

/** `accTitle` / `accDescr` when the source has them, otherwise what the diagram says. */
function contentOf(svg: SVGSVGElement): string {
  let content = [...svg.children]
    .filter((c) => c.localName === "title" || c.localName === "desc")
    .map((c) => oneLine(c.textContent))
    .filter(Boolean)
    .join(". ");
  if (!content) {
    const said = new Set<string>();
    for (const text of svg.querySelectorAll("text")) {
      // Wrapped labels are one `tspan` per line, with nothing between them.
      const lines = [...text.children].filter((c) => c.localName === "tspan");
      const label = oneLine(
        lines.length
          ? lines.map((l) => l.textContent).join(" ")
          : text.textContent,
      );
      if (label) said.add(label);
    }
    content = [...said].join(", ");
  }
  return content.length > 600 ? `${content.slice(0, 599)}…` : content;
}

/**
 * With SVG labels (no HTML), Mermaid starts a state's name at the left edge of its box;
 * anchor those names in the middle of the box instead.
 */
function centreStateLabels(svg: SVGSVGElement): void {
  const labels = svg.querySelectorAll("g.node.statediagram-state > g.label");
  for (const label of labels) {
    const at = /^translate\(\s*-[\d.]+[\s,]+(-?[\d.]+)\s*\)$/.exec(
      label.getAttribute("transform") ?? "",
    );
    if (!at) continue;
    label.setAttribute("transform", `translate(0, ${at[1]})`);
    label.setAttribute("text-anchor", "middle");
  }
}

/** Natural size, shrunk to fit the column down to 85% (text stays legible), then scrolled. */
function fit(svg: SVGSVGElement): void {
  const box = (svg.getAttribute("viewBox") ?? "").split(/[\s,]+/).map(Number);
  const width = box.length === 4 && box[2]! > 0 ? Math.ceil(box[2]!) : 0;
  svg.removeAttribute("height");
  svg.setAttribute("width", "100%");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  for (const name of ["role", "aria-roledescription", "aria-labelledby"]) {
    svg.removeAttribute(name);
  }
  svg.removeAttribute("aria-describedby");
  svg.setAttribute(
    "style",
    width
      ? `display:block;height:auto;margin-inline:auto;max-width:${width}px;min-width:${Math.round(width * 0.85)}px;`
      : "display:block;height:auto;margin-inline:auto;",
  );
}

let queue: Promise<unknown> = Promise.resolve();
let count = 0;

/** A prefix no diagram's own text can collide with. */
export function nextDiagramId(): string {
  const salt = Math.random().toString(36).slice(2, 7);
  return `sone-diagram-${salt}-${++count}`;
}

/**
 * Renders one checked source. Calls run one after another: Mermaid's configuration is
 * global. Throws when Mermaid cannot draw the source, or when `wanted` says by the time
 * its turn comes that nobody is waiting for it any more.
 */
export function drawDiagram(
  mermaid: SoneMermaid,
  code: string,
  theme: SoneDiagramTheme,
  doc: Document,
  wanted: () => boolean = () => true,
): Promise<SoneDrawnDiagram> {
  const job = async (): Promise<SoneDrawnDiagram> => {
    if (!wanted()) throw new Error("The diagram is no longer wanted.");
    // Labels are measured: wait for the fonts they are drawn with.
    await doc.fonts?.ready;
    const stage = doc.createElement("div");
    stage.setAttribute("aria-hidden", "true");
    stage.setAttribute("data-sone-diagram-stage", "");
    Object.assign(stage.style, {
      position: "absolute",
      top: "0",
      left: "-100000px",
      width: "1200px",
      visibility: "hidden",
    });
    doc.body.appendChild(stage);
    try {
      const id = nextDiagramId();
      mermaid.initialize(diagramMermaidConfig(theme));
      const { svg: markup } = await mermaid.render(id, code, stage);
      const svg = sanitizeDiagramSvg(markup);
      if (!svg) throw new Error("The diagram has no drawing.");
      const content = contentOf(svg);
      centreStateLabels(svg);
      fit(svg);
      return { markup: svg.outerHTML, id, content };
    } finally {
      stage.remove();
    }
  };
  const next = queue.then(job, job);
  queue = next.catch(() => undefined);
  return next;
}
