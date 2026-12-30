import type { EditorState, Line } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { syntaxTree } from "@codemirror/language";

import { ancestorNamed } from "./live-blocks";

// A code fence comes in pairs. An opening one alone would take all the text below it into the
// code, so the third backtick writes the closing fence too, and Backspace takes both away.

const FENCE = "```";
/** The quotes and list markers a line may start with, then the backticks alone. */
const FENCE_LINE = /^((?:[ \t]|>|[-*+][ \t]|\d{1,9}[.)][ \t])*)(`+)[ \t]*$/;

/** What the block's further lines start with: quotes stay, list markers become indentation. */
const continuation = (prefix: string) => prefix.replace(/[^>\t]/g, " ");

function inFence(state: EditorState, pos: number): boolean {
  return !!ancestorNamed(
    syntaxTree(state).resolveInner(pos, -1),
    (name) => name === "FencedCode",
  );
}

/** The line under `line` when it is the closing fence of a block that starts with `prefix`. */
function closingBelow(
  state: EditorState,
  line: Line,
  prefix: string,
): Line | null {
  if (line.number === state.doc.lines) return null;
  const next = state.doc.line(line.number + 1);
  return next.text.trimEnd() === continuation(prefix) + FENCE ? next : null;
}

/** Puts the caret on the line under the closing fence, adding one at the document's end. */
function leaveBelow(
  view: EditorView,
  closing: Line,
  removed: { from: number; to: number } | null,
): void {
  const last = closing.number === view.state.doc.lines;
  const cut = removed ? removed.to - removed.from : 0;
  view.dispatch({
    changes: [
      ...(removed ? [removed] : []),
      ...(last ? [{ from: closing.to, insert: view.state.lineBreak }] : []),
    ],
    selection: { anchor: closing.to + 1 - cut },
    scrollIntoView: true,
    userEvent: removed || last ? "input" : "select",
  });
}

/** The third backtick of a line opens an empty, closed block; inside one it leaves the block. */
export const closeFences = EditorView.inputHandler.of(
  (view, from, to, text) => {
    const { state } = view;
    if (
      text !== "`" ||
      from !== to ||
      state.readOnly ||
      state.selection.ranges.length > 1
    ) {
      return false;
    }
    const line = state.doc.lineAt(from);
    const match = FENCE_LINE.exec(state.sliceDoc(line.from, from));
    const rest = state.sliceDoc(from, line.to).trim();
    if (match?.[2] !== "``" || rest.includes("`")) return false;
    if (inFence(state, from)) {
      const closing = rest ? null : closingBelow(state, line, match[1]);
      if (!closing) return false;
      leaveBelow(view, closing, { from: line.from, to: closing.from });
      return true;
    }
    // Text after the caret becomes the code.
    const lines = [...(rest ? [rest] : []), FENCE]
      .map((part) => state.lineBreak + continuation(match[1]) + part)
      .join("");
    view.dispatch({
      changes: {
        from,
        to: line.to,
        insert: `\`${lines}`,
      },
      selection: { anchor: from + 1 },
      scrollIntoView: true,
      userEvent: "input.type",
    });
    return true;
  },
);

/** Backspace in the fence of a still empty block takes its closing fence along. */
export function deleteEmptyFence(view: EditorView): boolean {
  const { state } = view;
  const { main, ranges } = state.selection;
  if (state.readOnly || ranges.length > 1 || !main.empty) return false;
  const line = state.doc.lineAt(main.head);
  const match = FENCE_LINE.exec(line.text);
  if (match?.[2] !== FENCE || main.head !== line.to) return false;
  const closing = closingBelow(state, line, match[1]);
  // Two fences in a row are a pair only when the first of them opens the block.
  const block = ancestorNamed(
    syntaxTree(state).resolveInner(main.head, -1),
    (name) => name === "FencedCode",
  );
  if (!closing || block?.from !== line.from + match[1].length) return false;
  view.dispatch({
    changes: { from: main.head - 1, to: closing.to },
    scrollIntoView: true,
    userEvent: "delete.backward",
  });
  return true;
}

/** ArrowDown on the last line of a block that ends the document opens a line under it. */
export function leaveLastFence(view: EditorView): boolean {
  const { state } = view;
  const { main, ranges } = state.selection;
  if (state.readOnly || ranges.length > 1 || !main.empty) return false;
  const line = state.doc.lineAt(main.head);
  if (line.number !== state.doc.lines - 1 || !inFence(state, line.to)) {
    return false;
  }
  // Another visual line of the same, wrapped one.
  const below = view.moveVertically(main, true).head;
  if (below !== main.head && below < line.to) return false;
  const closing = state.doc.line(state.doc.lines);
  if (!/^[ \t>]*`{3,}[ \t]*$/.test(closing.text)) return false;
  leaveBelow(view, closing, null);
  return true;
}
