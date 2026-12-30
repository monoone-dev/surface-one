import {
  type EditorState,
  Facet,
  type Range,
  RangeSet,
  StateEffect,
} from "@codemirror/state";
import {
  Decoration,
  type DecorationSet,
  EditorView,
  ViewPlugin,
  type ViewUpdate,
  WidgetType,
} from "@codemirror/view";
import { syntaxTree } from "@codemirror/language";
import type { SyntaxNode, Tree } from "@lezer/common";
import {
  type MarkdownImage,
  type MarkdownImageResolver,
  inlineDataImage,
} from "../markdown-image";
import { type ImageSize, dataImageSize } from "./image-size";
import {
  CALLOUT_MARK,
  type MarkdownCalloutLabel,
  defaultCalloutLabel,
  markdownCallout,
} from "../markdown-callout";
import {
  highlightedRanges,
  isHighlightable,
  loadMarkdownHighlighter,
  markdownHighlighter,
} from "../markdown-highlight";
import {
  type BlockMark,
  type BlockPrefix,
  blockPrefix,
  listDepthAt,
} from "./live-blocks";
import { BULK_PARSE_MS, parseBudget, parsedTree } from "./live-parse";
import { isRevealed, revealedCarets } from "./live-reveal";

const HEADING = /^ATXHeading([1-6])$/;
const SETEXT = /^SetextHeading([12])$/;
const WIKILINK = /\[\[([^\]\n]+)\]\]/g;
const MAX_LIST_DEPTH = 6;

const hidden = Decoration.replace({});
const lineClass = (cls: string) => Decoration.line({ class: cls });
const markClass = (cls: string) => Decoration.mark({ class: cls });

/** The accessible names of a live editor's task boxes. */
export interface LiveMarkdownLabels {
  readonly task: string;
  readonly taskDone: string;
  /** The titles of callouts written without one (default: `$localize`d English). */
  readonly callout?: MarkdownCalloutLabel;
}

function defaultTaskLabels(): LiveMarkdownLabels {
  // The Vue and React twins load this file without `$localize`.
  if (typeof $localize !== "function") {
    return { task: "Task", taskDone: "Completed task" };
  }
  return {
    task: $localize`:Checkbox of a task in a note:Task`,
    taskDone: $localize`Completed task`,
  };
}

/** The task box labels (`createLiveMarkdown`'s `labels`); `$localize`d English by default. */
export const markdownTaskLabels = Facet.define<
  LiveMarkdownLabels,
  LiveMarkdownLabels
>({
  combine: (values) => values[0] ?? defaultTaskLabels(),
});

// The position is read when the box is pressed, not kept: an edit above would otherwise redraw
// every box under it.
class TaskBoxWidget extends WidgetType {
  constructor(private readonly checked: boolean) {
    super();
  }

  override eq(other: TaskBoxWidget): boolean {
    return other.checked === this.checked;
  }

  override toDOM(view: EditorView): HTMLElement {
    const slot = document.createElement("span");
    slot.className = "cm-md-marker cm-md-marker-task";
    const box = document.createElement("span");
    box.className = "cm-md-task-box";
    box.setAttribute("role", "checkbox");
    slot.append(box);
    this.label(box, view);
    box.addEventListener("mousedown", (event) => {
      event.preventDefault();
      if (view.state.readOnly) {
        return;
      }
      const task = blockPrefix(view.state, view.posAtDOM(slot))?.marks.find(
        (mark) => mark.name === "TaskMarker",
      );
      if (!task) {
        return;
      }
      const at = task.from + 1;
      const done = /x/i.test(view.state.sliceDoc(at, at + 1));
      view.dispatch({
        changes: { from: at, to: at + 1, insert: done ? " " : "x" },
        userEvent: "input.toggle",
      });
    });
    return slot;
  }

  // The same box changes state, so its colour can fade.
  override updateDOM(dom: HTMLElement, view: EditorView): boolean {
    const box = dom.querySelector<HTMLElement>(".cm-md-task-box");
    if (!box) return false;
    this.label(box, view);
    return true;
  }

  private label(box: HTMLElement, view: EditorView): void {
    const labels = view.state.facet(markdownTaskLabels);
    box.setAttribute("aria-checked", String(this.checked));
    box.setAttribute(
      "aria-label",
      this.checked ? labels.taskDone : labels.task,
    );
  }

  override ignoreEvent(): boolean {
    return true;
  }
}

const BULLETS = ["•", "◦", "▪"] as const;

class BulletWidget extends WidgetType {
  constructor(private readonly glyph: string) {
    super();
  }

  override eq(other: BulletWidget): boolean {
    return other.glyph === this.glyph;
  }

  override toDOM(): HTMLElement {
    const bullet = document.createElement("span");
    bullet.className = "cm-md-marker cm-md-bullet";
    bullet.textContent = this.glyph;
    return bullet;
  }
}

class RuleWidget extends WidgetType {
  override eq(): boolean {
    return true;
  }

  override toDOM(): HTMLElement {
    const rule = document.createElement("span");
    rule.className = "cm-md-hr";
    return rule;
  }
}

// The width/height attributes give the <img> its aspect ratio before it decodes, so the lines below
// it do not jump when it loads.
class ImageWidget extends WidgetType {
  constructor(
    private readonly src: string,
    private readonly alt: string,
    private readonly size: ImageSize | null,
  ) {
    super();
  }

  override eq(other: ImageWidget): boolean {
    return (
      other.src === this.src &&
      other.alt === this.alt &&
      other.size?.width === this.size?.width &&
      other.size?.height === this.size?.height
    );
  }

  override toDOM(view: EditorView): HTMLElement {
    const img = document.createElement("img");
    img.className = "cm-md-image-widget";
    img.alt = this.alt;
    if (this.size) {
      img.width = this.size.width;
      img.height = this.size.height;
    }
    img.draggable = false;
    img.decoding = "async";
    img.addEventListener("load", () => view.requestMeasure());
    img.src = this.src;
    return img;
  }

  override ignoreEvent(): boolean {
    return false;
  }
}

export const markdownImageSource = Facet.define<
  MarkdownImageResolver,
  MarkdownImageResolver
>({
  combine: (values) => values[0] ?? inlineDataImage,
});

function imageOf(
  resolved: string | MarkdownImage | null,
): { src: string; size: ImageSize | null } | null {
  if (!resolved) {
    return null;
  }
  if (typeof resolved === "string") {
    return { src: resolved, size: dataImageSize(resolved) };
  }
  return {
    src: resolved.src,
    size: { width: resolved.width, height: resolved.height },
  };
}

const bullets = BULLETS.map((glyph) => new BulletWidget(glyph));
const rule = new RuleWidget();

function childrenOf(node: SyntaxNode, name: string): SyntaxNode[] {
  const found: SyntaxNode[] = [];
  for (let child = node.firstChild; child; child = child.nextSibling) {
    if (child.name === name) {
      found.push(child);
    }
  }
  return found;
}

function sameLine(state: EditorState, node: SyntaxNode): boolean {
  return state.doc.lineAt(node.from).to >= node.to;
}

function decorateLink(
  state: EditorState,
  node: SyntaxNode,
  out: Range<Decoration>[],
): void {
  const marks = childrenOf(node, "LinkMark");
  const url = node.getChild("URL");
  if (marks.length < 3 || !url) {
    return;
  }
  const textFrom = marks[0].to;
  const textTo = marks[1].from;
  if (textTo > textFrom) {
    out.push(markClass("cm-md-link").range(textFrom, textTo));
  }
  // A view plugin may not hide a line break.
  if (sameLine(state, node) && !isRevealed(state, node.from, node.to)) {
    out.push(hidden.range(marks[0].from, marks[0].to));
    out.push(hidden.range(marks[1].from, node.to));
  }
}

class CodeLangWidget extends WidgetType {
  constructor(private readonly lang: string) {
    super();
  }

  override eq(other: CodeLangWidget): boolean {
    return other.lang === this.lang;
  }

  override toDOM(): HTMLElement {
    const label = document.createElement("span");
    label.className = "cm-md-code-lang";
    label.textContent = this.lang;
    return label;
  }
}

const highlighterReady = StateEffect.define<null>();

/** The syntax colours of a fenced block, mapped back over what sits between its lines. */
function colourCode(
  state: EditorState,
  node: SyntaxNode,
  lang: string,
  out: Range<Decoration>[],
): void {
  const highlight = markdownHighlighter();
  if (!highlight) return;
  // One node per line where a quote's `>` splits the text; one for all of it otherwise.
  const pieces = childrenOf(node, "CodeText");
  const html = highlight(
    pieces.map((p) => state.sliceDoc(p.from, p.to)).join(""),
    lang,
  );
  if (!html) return;
  const starts: number[] = [];
  let length = 0;
  for (const piece of pieces) {
    starts.push(length);
    length += piece.to - piece.from;
  }
  for (const { from, to, className } of highlightedRanges(html)) {
    const mark = markClass(className);
    pieces.forEach((piece, i) => {
      const a = Math.max(from - starts[i], 0) + piece.from;
      const b = Math.min(piece.from + to - starts[i], piece.to);
      if (b > a) out.push(mark.range(a, b));
    });
  }
}

// A code block reads as one framed box. Its fences fold: the opening one shows only its language,
// the closing one is blank; each comes back while the caret is on its line.
function decorateCodeBlock(
  state: EditorState,
  node: SyntaxNode,
  fenced: boolean,
  visible: { readonly from: number; readonly to: number },
  out: Range<Decoration>[],
): void {
  const { doc } = state;
  const first = doc.lineAt(node.from).number;
  const last = doc.lineAt(node.to).number;
  const marks = fenced ? node.getChildren("CodeMark") : [];
  const closed = marks.length >= 2;
  const from = Math.max(first, doc.lineAt(visible.from).number);
  const to = Math.min(last, doc.lineAt(visible.to).number);
  const shown = (n: number) => {
    const line = doc.line(n);
    return isRevealed(state, line.from, line.to);
  };
  for (let n = from; n <= to; n++) {
    const fence = fenced && (n === first || (closed && n === last));
    let cls = "cm-md-codeblock";
    if (n === first) cls += " cm-md-code-start";
    if (n === last) cls += " cm-md-code-end";
    if (fence)
      cls += shown(n) ? " cm-md-fence" : " cm-md-fence cm-md-fence-folded";
    out.push(lineClass(cls).range(doc.line(n).from));
  }
  if (marks.length === 0) {
    return;
  }
  const open = marks[0];
  const info = node.getChild("CodeInfo");
  const lang = info
    ? (state.sliceDoc(info.from, info.to).trim().split(/\s+/)[0] ?? "")
    : "";
  if (isHighlightable(lang)) {
    colourCode(state, node, lang, out);
  }
  if (!shown(first)) {
    out.push(
      (lang
        ? Decoration.replace({ widget: new CodeLangWidget(lang) })
        : hidden
      ).range(open.from, doc.line(first).to),
    );
  }
  if (closed && last !== first && !shown(last)) {
    const close = marks[marks.length - 1];
    const closeLine = doc.lineAt(close.from);
    if (closeLine.number === last) {
      out.push(hidden.range(close.from, closeLine.to));
    }
  }
}

// Under the caret the source line is revealed ABOVE the still-rendered image, so revealing it adds one
// line instead of removing the image's whole height.
function decorateImage(
  state: EditorState,
  node: SyntaxNode,
  out: Range<Decoration>[],
): void {
  const marks = childrenOf(node, "LinkMark");
  const url = node.getChild("URL");
  const image =
    url && marks.length >= 2 && sameLine(state, node)
      ? imageOf(
          state.facet(markdownImageSource)(
            state.doc.sliceString(url.from, url.to),
          ),
        )
      : null;
  if (!image) {
    out.push(markClass("cm-md-image").range(node.from, node.to));
    return;
  }
  const alt = state.doc.sliceString(marks[0].to, marks[1].from).trim();
  const widget = new ImageWidget(image.src, alt, image.size);
  if (!isRevealed(state, node.from, node.to)) {
    out.push(Decoration.replace({ widget }).range(node.from, node.to));
    return;
  }
  out.push(markClass("cm-md-image").range(node.from, node.to));
  out.push(Decoration.widget({ widget, side: 1 }).range(node.to));
}

class CalloutMarkWidget extends WidgetType {
  constructor(private readonly title: string) {
    super();
  }

  override eq(other: CalloutMarkWidget): boolean {
    return other.title === this.title;
  }

  override toDOM(): HTMLElement {
    const mark = document.createElement("span");
    mark.className = "cm-md-callout-mark";
    mark.textContent = this.title;
    return mark;
  }
}

function decorateQuote(
  state: EditorState,
  node: SyntaxNode,
  tree: Tree,
  visible: { readonly from: number; readonly to: number },
  out: Range<Decoration>[],
): void {
  const { doc } = state;
  const firstLine = doc.lineAt(node.from);
  const first = firstLine.number;
  const last = doc.lineAt(node.to).number;
  const start = blockPrefix(state, node.from, tree)?.to ?? node.from;
  const mark =
    node.parent?.name === "Document"
      ? CALLOUT_MARK.exec(doc.sliceString(start, firstLine.to))
      : null;
  const callout = mark
    ? markdownCallout(
        mark[1],
        state.facet(markdownTaskLabels).callout ?? defaultCalloutLabel(),
      )
    : null;
  const from = Math.max(first, doc.lineAt(visible.from).number);
  const to = Math.min(last, doc.lineAt(visible.to).number);
  for (let n = from; n <= to; n++) {
    let cls = callout
      ? `cm-md-callout is-${callout.kind}${n === first ? " cm-md-callout-title" : ""}`
      : "cm-md-quote";
    if (n === first) cls += " cm-md-quote-start";
    if (n === last) cls += " cm-md-quote-end";
    out.push(lineClass(cls).range(doc.line(n).from));
  }
  if (mark && callout && from === first) {
    const end = start + mark[0].length;
    if (!isRevealed(state, start, Math.max(start, end - 1))) {
      const title = end === firstLine.to ? callout.title : "";
      out.push(
        Decoration.replace({ widget: new CalloutMarkWidget(title) }).range(
          start,
          end,
        ),
      );
    }
  }
}

function lastMark(
  marks: readonly BlockMark[],
  name: BlockMark["name"],
): BlockMark | undefined {
  return marks.filter((mark) => mark.name === name).pop();
}

/** Draws the markers a line starts with; returns what it replaced. */
function decoratePrefix(
  state: EditorState,
  tree: Tree,
  prefix: BlockPrefix,
  out: Range<Decoration>[],
): void {
  if (
    prefix.to > prefix.from &&
    isRevealed(state, prefix.from, prefix.to - 1)
  ) {
    return;
  }
  const { marks } = prefix;
  const task = lastMark(marks, "TaskMarker");
  const list = lastMark(marks, "ListMark");
  if (list?.ordered && !task) {
    // The number stays text, in a slot as wide as the other markers.
    const next = marks[marks.indexOf(list) + 1];
    const slotEnd = next?.from ?? prefix.to;
    if (list.from > prefix.from) {
      out.push(hidden.range(prefix.from, list.from));
    }
    out.push(
      markClass("cm-md-marker cm-md-listmark").range(list.from, slotEnd),
    );
    if (prefix.to > slotEnd) {
      out.push(hidden.range(slotEnd, prefix.to));
    }
    return;
  }
  const widget = task
    ? new TaskBoxWidget(/x/i.test(state.sliceDoc(task.from, task.to)))
    : list
      ? bullets[Math.min(listDepthAt(tree, list.from), bullets.length) - 1]
      : null;
  out.push(
    (widget ? Decoration.replace({ widget }) : hidden).range(
      prefix.from,
      prefix.to,
    ),
  );
}

function decorateLines(
  state: EditorState,
  tree: Tree,
  from: number,
  to: number,
  out: Range<Decoration>[],
): void {
  for (let pos = from; pos <= to;) {
    const line = state.doc.lineAt(pos);
    if (line.length > 0) {
      const prefix = blockPrefix(state, line.from, tree);
      if (prefix) decoratePrefix(state, tree, prefix, out);
      const item = prefix && lastMark(prefix.marks, "ListMark");
      const depth = Math.min(
        listDepthAt(tree, item?.from ?? prefix?.to ?? line.from),
        MAX_LIST_DEPTH,
      );
      if (depth > 0) {
        out.push(
          lineClass(
            `cm-md-list cm-md-depth-${depth}${item ? " cm-md-list-item" : ""}`,
          ).range(line.from),
        );
      }
    }
    pos = line.to + 1;
  }
}

const SCHEME = /^(?:https?:|mailto:)/i;

/** The address of the link at `pos`; only what a browser may open from untrusted text. */
function linkAt(state: EditorState, pos: number, tree: Tree): string | null {
  for (
    let node: SyntaxNode | null = tree.resolveInner(pos, 1);
    node;
    node = node.parent
  ) {
    const url =
      node.name === "URL"
        ? node
        : node.name === "Link" || node.name === "Autolink"
          ? node.getChild("URL")
          : null;
    if (!url) continue;
    const text = state.sliceDoc(url.from, url.to).replace(/^<|>$/g, "");
    const href = /^www\./i.test(text)
      ? `https://${text}`
      : /^[^\s:/@]+@[^\s/]+$/.test(text)
        ? `mailto:${text}`
        : text;
    return SCHEME.test(href) ? href : null;
  }
  return null;
}

// Through a real link inside the editor, so an app that routes link clicks sees this one too.
function openLink(view: EditorView, href: string): void {
  const link = view.dom.ownerDocument.createElement("a");
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.hidden = true;
  view.dom.append(link);
  link.click();
  link.remove();
}

/** ⌘/Ctrl-click follows a link; a plain click does where the text cannot be edited. */
const followLinks = EditorView.domEventHandlers({
  mousedown(event, view) {
    const plain = view.state.readOnly;
    if (event.button !== 0 || !(plain || event.metaKey || event.ctrlKey)) {
      return false;
    }
    const target = (event.target as HTMLElement | null)?.closest?.(
      ".cm-md-link",
    );
    if (!target) return false;
    const href = linkAt(
      view.state,
      view.posAtDOM(target),
      syntaxTree(view.state),
    );
    if (!href) return false;
    openLink(view, href);
    return true;
  },
});

function buildDecorations(view: EditorView, tree: Tree): DecorationSet {
  const { state } = view;
  const out: Range<Decoration>[] = [];
  const codeRanges: [number, number][] = [];
  const isActive = (pos: number) => {
    const line = state.doc.lineAt(pos);
    return isRevealed(state, line.from, line.to);
  };

  for (const visible of view.visibleRanges) {
    const { from, to } = visible;
    decorateLines(state, tree, from, to, out);
    tree.iterate({
      from,
      to,
      enter: (ref) => {
        const name = ref.name;
        const node = ref.node;
        const heading = HEADING.exec(name) ?? SETEXT.exec(name);
        if (heading) {
          const line = state.doc.lineAt(ref.from);
          // `#` with no text yet, or `-` just typed under a paragraph, is not a heading so far.
          const typing = name.startsWith("Setext")
            ? isActive(ref.to)
            : /^[ \t>]*#+$/.test(line.text);
          if (!typing) {
            out.push(lineClass(`cm-md-h${heading[1]}`).range(line.from));
          }
          return;
        }
        switch (name) {
          case "HeaderMark": {
            const parent = node.parent;
            if (!parent || isActive(ref.from)) return;
            // The opening `##` belongs to the line's prefix; this is a closing one or an underline.
            if (!HEADING.test(parent.name) || ref.from > parent.from) {
              out.push(hidden.range(ref.from, ref.to));
            }
            return;
          }
          case "StrongEmphasis":
            out.push(markClass("cm-md-strong").range(ref.from, ref.to));
            return;
          case "Emphasis":
            out.push(markClass("cm-md-em").range(ref.from, ref.to));
            return;
          case "Strikethrough":
            out.push(markClass("cm-md-strike").range(ref.from, ref.to));
            return;
          case "Highlight":
            out.push(markClass("cm-md-highlight").range(ref.from, ref.to));
            return;
          case "InlineCode":
            codeRanges.push([ref.from, ref.to]);
            out.push(markClass("cm-md-code").range(ref.from, ref.to));
            return;
          case "EmphasisMark":
          case "StrikethroughMark":
          case "HighlightMark":
            if (
              node.parent &&
              !isRevealed(state, node.parent.from, node.parent.to)
            ) {
              out.push(hidden.range(ref.from, ref.to));
            }
            return;
          case "CodeMark":
            if (
              node.parent?.name === "InlineCode" &&
              !isRevealed(state, node.parent.from, node.parent.to)
            ) {
              out.push(hidden.range(ref.from, ref.to));
            }
            return;
          case "Link":
            decorateLink(state, node, out);
            return;
          case "Autolink":
            for (const mark of childrenOf(node, "LinkMark")) {
              if (!isRevealed(state, ref.from, ref.to)) {
                out.push(hidden.range(mark.from, mark.to));
              }
            }
            return;
          case "URL":
            if (node.parent?.name !== "Link") {
              out.push(markClass("cm-md-link").range(ref.from, ref.to));
            }
            return;
          case "Image":
            decorateImage(state, node, out);
            return false;
          case "FencedCode":
          case "CodeBlock":
            codeRanges.push([ref.from, ref.to]);
            decorateCodeBlock(state, node, name === "FencedCode", visible, out);
            return false;
          case "Blockquote":
            // A nested quote sits inside the outer one's lines.
            if (node.parent?.name !== "Blockquote") {
              decorateQuote(state, node, tree, visible, out);
            }
            return;
          case "HorizontalRule":
            if (!isActive(ref.from)) {
              out.push(
                Decoration.replace({ widget: rule }).range(ref.from, ref.to),
              );
            }
            return;
          case "Task": {
            const box = node.getChild("TaskMarker");
            if (
              box &&
              ref.to > box.to &&
              /x/i.test(state.sliceDoc(box.from, box.to))
            ) {
              out.push(markClass("cm-md-task-done").range(box.to, ref.to));
            }
            return;
          }
          default:
            return;
        }
      },
    });

    const text = state.doc.sliceString(from, to);
    for (const match of text.matchAll(WIKILINK)) {
      const start = from + (match.index ?? 0);
      const end = start + match[0].length;
      if (codeRanges.some(([a, b]) => start >= a && end <= b)) {
        continue;
      }
      out.push(markClass("cm-md-wikilink").range(start + 2, end - 2));
      if (!isRevealed(state, start, end)) {
        out.push(hidden.range(start, start + 2));
        out.push(hidden.range(end - 2, end));
      }
    }
  }

  return Decoration.set(out, true);
}

/** Whether the document names a language to colour (looked at until the colours are loaded). */
function wantsHighlighter(view: EditorView, tree: Tree): boolean {
  let found = false;
  for (const { from, to } of view.visibleRanges) {
    tree.iterate({
      from,
      to,
      enter: (ref) => {
        if (found) return false;
        if (ref.name === "CodeInfo") {
          const info = view.state.sliceDoc(ref.from, ref.to);
          found = isHighlightable(info.trim().split(/\s+/)[0] ?? "");
        }
        return;
      },
    });
  }
  return found;
}

const previewPlugin = ViewPlugin.fromClass(
  class {
    decorations: DecorationSet;
    private loading = false;
    private destroyed = false;

    constructor(private readonly view: EditorView) {
      this.decorations = this.build(BULK_PARSE_MS);
    }

    update(update: ViewUpdate): void {
      if (
        update.docChanged ||
        update.viewportChanged ||
        revealedCarets(update.startState) !== revealedCarets(update.state) ||
        syntaxTree(update.startState) !== syntaxTree(update.state) ||
        update.startState.facet(markdownImageSource) !==
          update.state.facet(markdownImageSource) ||
        update.transactions.some((tr) =>
          tr.effects.some((effect) => effect.is(highlighterReady)),
        )
      ) {
        this.decorations = this.build(parseBudget(update.transactions));
      }
    }

    private build(budget: number): DecorationSet {
      const { view } = this;
      const tree = parsedTree(view.state, view.viewport.to, budget);
      if (
        !this.loading &&
        !markdownHighlighter() &&
        wantsHighlighter(view, tree)
      ) {
        this.loading = true;
        loadMarkdownHighlighter().then(
          () => {
            if (!this.destroyed) {
              view.dispatch({ effects: highlighterReady.of(null) });
            }
          },
          () => {
            this.loading = false;
          },
        );
      }
      return buildDecorations(view, tree);
    }

    destroy(): void {
      this.destroyed = true;
    }
  },
  {
    decorations: (plugin) => plugin.decorations,
    // The arrows and the pointer step over what is not shown.
    provide: (plugin) =>
      EditorView.atomicRanges.of((view) => {
        const set = view.plugin(plugin)?.decorations;
        return set ? hiddenRanges(set) : RangeSet.empty;
      }),
  },
);

const hiddenBySet = new WeakMap<DecorationSet, DecorationSet>();

function hiddenRanges(set: DecorationSet): DecorationSet {
  let ranges = hiddenBySet.get(set);
  if (!ranges) {
    ranges = set.update({ filter: (_from, _to, value) => value.point });
    hiddenBySet.set(set, ranges);
  }
  return ranges;
}

export const livePreview = [followLinks, previewPlugin];
