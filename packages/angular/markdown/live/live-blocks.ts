import {
  EditorSelection,
  EditorState,
  type SelectionRange,
  type Transaction,
  type TransactionSpec,
} from "@codemirror/state";
import type { EditorView } from "@codemirror/view";
import { syntaxTree } from "@codemirror/language";
import type { SyntaxNode, Tree } from "@lezer/common";

// The block markers at the start of a line (`>`, `-`, `1.`, `- [ ]`, `##`) are drawn, not typed:
// the text after them never moves when the caret arrives. This file finds them and gives the
// keyboard its behaviour around them; `live-preview.ts` draws them.

export interface BlockMark {
  readonly name: "QuoteMark" | "ListMark" | "TaskMarker" | "HeaderMark";
  readonly from: number;
  readonly to: number;
  /** An `1.` marker, whose number stays text. */
  readonly ordered: boolean;
}

export interface BlockPrefix {
  /** The line's start. */
  readonly from: number;
  /** Where the line's own text starts. */
  readonly to: number;
  /** Outermost first; empty for the indentation of a list item's further lines. */
  readonly marks: readonly BlockMark[];
}

const CANDIDATE = /^(?:[ \t]|[>#*+-]|\d{1,9}[.)])/;
const ATX = /^ATXHeading[1-6]$/;
const CODE = new Set(["FencedCode", "CodeBlock", "HTMLBlock", "CommentBlock"]);

function isBlockMark(node: SyntaxNode): node is SyntaxNode & {
  name: BlockMark["name"];
} {
  switch (node.name) {
    case "QuoteMark":
    case "ListMark":
    case "TaskMarker":
      return true;
    case "HeaderMark":
      return (
        !!node.parent &&
        ATX.test(node.parent.name) &&
        node.parent.from === node.from
      );
    default:
      return false;
  }
}

export function ancestorNamed(
  node: SyntaxNode | null,
  test: (name: string) => boolean,
): SyntaxNode | null {
  for (let n = node; n; n = n.parent) {
    if (test(n.name)) return n;
  }
  return null;
}

/** How many lists hold the text at `pos`. */
export function listDepthAt(tree: Tree, pos: number, side: 1 | -1 = 1): number {
  let depth = 0;
  for (let n: SyntaxNode | null = tree.resolve(pos, side); n; n = n.parent) {
    if (n.name === "ListItem") depth++;
  }
  return depth;
}

/** The markers `pos`'s line starts with, or `null` when it starts with its own text. */
export function blockPrefix(
  state: EditorState,
  pos: number,
  tree: Tree = syntaxTree(state),
): BlockPrefix | null {
  const line = state.doc.lineAt(pos);
  if (!CANDIDATE.test(line.text)) return null;
  const marks: BlockMark[] = [];
  let end = line.from;
  let open = true;
  const gapAt = (at: number) =>
    /^[ \t]*/.exec(line.text.slice(at - line.from))?.[0].length ?? 0;
  tree.iterate({
    from: line.from,
    to: line.to,
    enter: ({ node }) => {
      if (!open || node.from > end + gapAt(end)) return false;
      if (node.from < line.from || !isBlockMark(node)) return;
      const gap = gapAt(node.to);
      // Without the space it is still being typed (`-`, `#`, `**`): leave it as text.
      if (node.name !== "QuoteMark" && gap === 0) {
        open = false;
        return false;
      }
      marks.push({
        name: node.name,
        from: node.from,
        to: node.to,
        ordered: node.parent?.parent?.name === "OrderedList",
      });
      end = node.to + (node.name === "QuoteMark" ? Math.min(gap, 1) : gap);
      return;
    },
  });
  if (marks.length > 0) return { from: line.from, to: end, marks };

  // A further line of a list item: its indentation only says where it belongs.
  const indent = gapAt(line.from);
  if (indent === 0 || indent === line.length) return null;
  const node = tree.resolveInner(line.from + indent, 1);
  const item = ancestorNamed(node, (name) => name === "ListItem");
  if (
    !item ||
    item.from >= line.from ||
    ancestorNamed(node, (name) => CODE.has(name) || name === "Table")
  ) {
    return null;
  }
  return { from: line.from, to: line.from + indent, marks };
}

const INLINE = new Set([
  "StrongEmphasis",
  "Emphasis",
  "Strikethrough",
  "InlineCode",
  "Link",
]);

/** The text between the marks of an inline node that starts (or ends) at `pos`. */
function insideMarks(
  tree: Tree,
  pos: number,
  side: 1 | -1,
): { from: number; to: number; inner: number } | null {
  for (
    let node: SyntaxNode | null = tree.resolveInner(pos, side);
    node;
    node = node.parent
  ) {
    if (!INLINE.has(node.name)) continue;
    if ((side === 1 ? node.from : node.to) !== pos) continue;
    const marks: SyntaxNode[] = [];
    for (let c = node.firstChild; c; c = c.nextSibling) {
      if (c.name.endsWith("Mark")) marks.push(c);
    }
    const close = node.name === "Link" ? marks[1] : marks[marks.length - 1];
    if (marks.length < 2 || !close) continue;
    return {
      from: node.from,
      to: node.to,
      inner: side === 1 ? marks[0].to : close.from,
    };
  }
  return null;
}

// Rendered marks are invisible, so a selection drawn over "bold" may start before its `**` and
// end inside: move such an edge to the visible side, or a command would split the pair.
function balance(tree: Tree, range: SelectionRange): SelectionRange {
  let { from, to } = range;
  for (let i = 0; i < 4; i++) {
    const start = insideMarks(tree, from, 1);
    const end = insideMarks(tree, to, -1);
    if (start && start.inner < to && to < start.to) from = start.inner;
    else if (end && end.inner > from && from > end.from) to = end.inner;
    else break;
  }
  if (from === range.from && to === range.to) return range;
  return range.anchor <= range.head
    ? EditorSelection.range(from, to)
    : EditorSelection.range(to, from);
}

function settle(tr: Transaction, range: SelectionRange): SelectionRange {
  const state = tr.startState;
  const tree = syntaxTree(state);
  const prefix = blockPrefix(state, range.head, tree);
  if (prefix && range.head < prefix.to) {
    const old = state.selection.main.head;
    // Moving on from the text's start is how the source is reached on purpose.
    const deliberate =
      old >= prefix.from &&
      old <= prefix.to &&
      !tr.isUserEvent("select.pointer");
    if (range.empty) {
      return deliberate ? range : EditorSelection.cursor(prefix.to);
    }
    const line = state.doc.lineAt(range.head);
    if (
      !deliberate &&
      range.anchor >= prefix.to &&
      range.anchor <= line.to &&
      range.anchor !== prefix.to
    ) {
      return EditorSelection.range(range.anchor, prefix.to);
    }
  }
  return range.empty ? range : balance(tree, range);
}

/** Keeps a caret moved by the arrows or the pointer on the text, not before its markers. */
export const settleSelection = EditorState.transactionFilter.of(
  (tr): TransactionSpec | readonly TransactionSpec[] => {
    if (!tr.selection || tr.docChanged || !tr.isUserEvent("select")) return tr;
    const ranges = tr.selection.ranges.map((range) => settle(tr, range));
    if (ranges.every((range, i) => range === tr.selection?.ranges[i])) {
      return tr;
    }
    return [
      tr,
      { selection: EditorSelection.create(ranges, tr.selection.mainIndex) },
    ];
  },
);

function caretAfterPrefix(state: EditorState): BlockPrefix | null {
  const { main, ranges } = state.selection;
  if (state.readOnly || ranges.length > 1 || !main.empty) return null;
  const prefix = blockPrefix(state, main.head);
  return prefix && prefix.to === main.head ? prefix : null;
}

/**
 * Backspace at the start of a line's text takes its marker away: a nested item moves out a
 * level (`outdent`), anything else becomes a paragraph.
 */
export function deleteBlockMarker(
  view: EditorView,
  outdent: () => boolean,
): boolean {
  const { state } = view;
  const prefix = caretAfterPrefix(state);
  if (!prefix) return false;
  const last = prefix.marks[prefix.marks.length - 1];
  const list = last?.name === "ListMark" || last?.name === "TaskMarker";
  const tree = syntaxTree(state);
  if (list && listDepthAt(tree, last.from) > 1 && outdent()) return true;

  let from = prefix.from;
  let insert = "";
  if (!last) {
    from = Math.max(0, prefix.from - 1);
  } else {
    const kept = prefix.marks.filter((mark) =>
      list
        ? mark.name === "QuoteMark"
        : mark.from < last.from && mark.name !== "TaskMarker",
    );
    const before = kept[kept.length - 1];
    if (list) {
      from = before
        ? Math.min(before.to + 1, prefix.marks[kept.length].from)
        : prefix.from;
    } else {
      from = last.from;
    }
    // Right under an item or a quote the text would still belong to it (CommonMark's lazy
    // continuation), so a blank line sets it apart.
    const above = prefix.from > 0 ? state.doc.lineAt(prefix.from - 1) : null;
    if (last.name !== "HeaderMark" && above && above.text.trim() !== "") {
      const owner = ancestorNamed(
        tree.resolveInner(above.to, -1),
        (name) => name === (list ? "ListItem" : "Blockquote"),
      );
      if (owner) {
        const lead = state.sliceDoc(prefix.from, from);
        insert = `${lead.trimEnd()}\n`;
        view.dispatch({
          changes: [
            { from: prefix.from, insert },
            { from, to: prefix.to },
          ],
          selection: { anchor: from + insert.length },
          scrollIntoView: true,
          userEvent: "delete.backward",
        });
        return true;
      }
    }
  }
  view.dispatch({
    changes: { from, to: prefix.to },
    selection: { anchor: from },
    scrollIntoView: true,
    userEvent: "delete.backward",
  });
  return true;
}

/** Enter at the start of a heading's text opens a line above it instead of emptying it. */
export function openLineAboveHeading(view: EditorView): boolean {
  const { state } = view;
  const prefix = caretAfterPrefix(state);
  if (
    !prefix ||
    prefix.marks.length !== 1 ||
    prefix.marks[0].name !== "HeaderMark" ||
    prefix.to === state.doc.lineAt(prefix.from).to
  ) {
    return false;
  }
  view.dispatch({
    changes: { from: prefix.from, insert: state.lineBreak },
    scrollIntoView: true,
    userEvent: "input",
  });
  return true;
}
