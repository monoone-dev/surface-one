import type { EditorState } from "@codemirror/state";
import type { SyntaxNode } from "@lezer/common";

import { BULK_PARSE_MS, parsedTree } from "./live-parse";

// The blocks of a note (a heading, a line of text, a list item with what is under it, a table,
// a code block…) and moving one of them. A block is whole lines, so a move only reorders lines,
// plus what markdown needs around them: the blank lines, the indentation and the numbers.

export type LiveBlockKind =
  "text" | "heading" | "list" | "quote" | "code" | "table" | "rule" | "other";

export interface LiveBlock {
  readonly kind: LiveBlockKind;
  /** The first and last line numbers, a list item's nested items included. */
  readonly first: number;
  readonly last: number;
  /** The last line before a list item's nested items. */
  readonly own: number;
  /** How far a list item is indented. */
  readonly indent: number;
  readonly parent: LiveBlock | null;
}

export interface BlockTarget {
  /** The block goes above this line number (one past the last line: to the end). */
  readonly line: number;
  /** The indentation of a list item there. */
  readonly indent: number;
}

const ITEM = /^([ \t]*)(?:[-*+]|(\d{1,9})[.)])(?:[ \t]+|$)/;
const LISTS = new Set(["BulletList", "OrderedList"]);

function kindOf(name: string): LiveBlockKind {
  if (/Heading/.test(name)) return "heading";
  switch (name) {
    case "Paragraph":
      return "text";
    case "Blockquote":
      return "quote";
    case "FencedCode":
    case "CodeBlock":
      return "code";
    case "Table":
      return "table";
    case "HorizontalRule":
      return "rule";
    default:
      return "other";
  }
}

const cache = new WeakMap<EditorState, readonly LiveBlock[]>();

/** Every block of the note, in order; a list item comes before its nested ones. */
export function liveBlocks(state: EditorState): readonly LiveBlock[] {
  const known = cache.get(state);
  if (known) return known;
  const { doc } = state;
  const blocks: LiveBlock[] = [];
  const lineOf = (pos: number) => doc.lineAt(pos).number;
  // A node may end at the start of the line under it.
  const lastOf = (node: SyntaxNode) => {
    let line = doc.lineAt(node.to);
    while (line.number > lineOf(node.from) && !line.text.trim()) {
      line = doc.line(line.number - 1);
    }
    return line.number;
  };
  const list = (node: SyntaxNode, parent: LiveBlock | null) => {
    for (let item = node.firstChild; item; item = item.nextSibling) {
      if (item.name !== "ListItem") continue;
      const first = lineOf(item.from);
      const nested: SyntaxNode[] = [];
      for (let c = item.firstChild; c; c = c.nextSibling) {
        if (LISTS.has(c.name) && lineOf(c.from) > first) nested.push(c);
      }
      const last = lastOf(item);
      const block: LiveBlock = {
        kind: "list",
        first,
        last,
        own: nested[0] ? lineOf(nested[0].from) - 1 : last,
        indent: ITEM.exec(doc.line(first).text)?.[1].length ?? 0,
        parent,
      };
      blocks.push(block);
      for (const child of nested) list(child, block);
    }
  };
  const add = (kind: LiveBlockKind, first: number, last: number) =>
    blocks.push({ kind, first, last, own: last, indent: 0, parent: null });
  const top = parsedTree(state, doc.length, BULK_PARSE_MS).topNode;
  for (let node = top.firstChild; node; node = node.nextSibling) {
    if (LISTS.has(node.name)) {
      list(node, null);
      continue;
    }
    const first = lineOf(node.from);
    const last = lastOf(node);
    const kind = kindOf(node.name);
    // Each line of a paragraph is a line of its own here, and moves on its own.
    if (kind === "text") for (let n = first; n <= last; n++) add(kind, n, n);
    else add(kind, first, last);
  }
  cache.set(state, blocks);
  return blocks;
}

/** The innermost block line `number` belongs to, or `null` on a blank line between blocks. */
export function blockAtLine(
  state: EditorState,
  number: number,
): LiveBlock | null {
  let found: LiveBlock | null = null;
  for (const block of liveBlocks(state)) {
    if (block.first > number) break;
    if (block.last >= number) found = block;
  }
  return found;
}

interface Row {
  text: string;
  readonly block: LiveBlock | null;
  readonly moved: boolean;
  /** The line's number before the move; 0 for a new blank one. */
  readonly number: number;
}

const blank = (): Row => ({ text: "", block: null, moved: false, number: 0 });
const isBlank = (row: Row | undefined) => !!row && row.text.trim() === "";

/** Whether `below` right under `above` would be read as something else than the two of them. */
function needsBlank(above: Row, below: Row): boolean {
  const a = above.block?.kind ?? "text";
  const b = below.block?.kind ?? "text";
  if (a === "list") return b !== "list";
  if (b === "list") return above.moved && a !== "heading";
  if (a === "table" || a === "other" || b === "other") return true;
  if (a === "quote") return b === "text" || b === "quote";
  if (a !== "text") return false;
  return (
    b === "table" ||
    b === "rule" ||
    (b === "heading" && !/^ {0,3}#/.test(below.text)) ||
    (b === "code" && !/^ {0,3}[`~]{3}/.test(below.text))
  );
}

function shift(text: string, by: number): string {
  if (by >= 0) return text.trim() ? " ".repeat(by) + text : text;
  const lead = /^[ \t]*/.exec(text)?.[0].length ?? 0;
  return text.slice(Math.min(lead, -by));
}

/** Counts the ordered items around the item in row `at` again, each level on its own. */
function renumber(rows: Row[], at: number, removed: number | null): void {
  const inList = (row: Row | undefined) =>
    !!row && (row.block?.kind === "list" || isBlank(row));
  let from = at;
  let to = at;
  while (inList(rows[from - 1])) from--;
  while (inList(rows[to + 1])) to++;

  interface Level {
    readonly indent: number;
    readonly items: { readonly row: number; readonly number: number }[];
  }
  const done: Level[] = [];
  const open: Level[] = [];
  for (let i = from; i <= to; i++) {
    const row = rows[i];
    if (row.block?.kind !== "list" || !startsItem(row)) continue;
    const match = ITEM.exec(row.text);
    if (!match) continue;
    const indent = match[1].length;
    while (open.length && open[open.length - 1].indent > indent) {
      done.push(open.pop() as Level);
    }
    let level = open[open.length - 1];
    if (level?.indent !== indent) {
      level = { indent, items: [] };
      open.push(level);
    }
    if (match[2]) level.items.push({ row: i, number: Number(match[2]) });
  }
  for (const { items } of [...done, ...open]) {
    const kept = items.filter(({ row }) => !rows[row].moved);
    const touched =
      kept.length < items.length || (removed !== null && items.length > 0);
    // `1. 1. 1.` is left the way it was written.
    if (!touched || (kept.length > 1 && allSame(kept))) continue;
    const start = kept.length
      ? Math.min(...kept.map((item) => item.number), removed ?? Infinity)
      : 1;
    items.forEach(({ row }, i) => {
      rows[row].text = rows[row].text.replace(/\d+/, String(start + i));
    });
  }
}

function sameList(rows: readonly Row[], a: Row, b: Row): boolean {
  const [from, to] = [rows.indexOf(a), rows.indexOf(b)].sort((x, y) => x - y);
  return rows
    .slice(from, to + 1)
    .every((row) => row.block?.kind === "list" || isBlank(row));
}

const startsItem = (row: Row) => row.block?.first === row.number;
const allSame = (items: readonly { readonly number: number }[]) =>
  items.every((item) => item.number === items[0].number);

export interface MovedText {
  readonly value: string;
  /** Where a position of the old text is now. */
  readonly map: (pos: number) => number;
}

/** The text with `block` moved to `target`, or `null` when that changes nothing. */
export function moveBlock(
  state: EditorState,
  block: LiveBlock,
  target: BlockTarget,
): MovedText | null {
  const { doc } = state;
  if (target.line > block.first && target.line <= block.last) return null;
  const owner: (LiveBlock | null)[] = new Array(doc.lines + 2).fill(null);
  for (const b of liveBlocks(state)) {
    for (let n = b.first; n <= b.last; n++) owner[n] = b;
  }
  const rows: Row[] = [];
  for (let n = 1; n <= doc.lines; n++) {
    rows.push({
      text: doc.line(n).text,
      block: owner[n],
      moved: n >= block.first && n <= block.last,
      number: n,
    });
  }
  const list = block.kind === "list";
  const moved = rows.slice(block.first - 1, block.last);
  if (list) {
    for (const row of moved) {
      row.text = shift(row.text, target.indent - block.indent);
    }
  }

  // Close the gap it leaves.
  const above = rows.slice(0, block.first - 1);
  const below = rows.slice(block.last);
  let before = 0;
  while (isBlank(above[above.length - 1])) {
    above.pop();
    before++;
  }
  let after = 0;
  while (isBlank(below[0])) {
    below.shift();
    after++;
  }
  const prev = above[above.length - 1];
  const next = below[0];
  let gap = 0;
  if (prev && next) {
    gap =
      prev.block?.kind === "list" && next.block?.kind === "list"
        ? Math.min(before, after)
        : Math.max(before, after, needsBlank(prev, next) ? 1 : 0);
  }
  const rest = [...above, ...Array.from({ length: gap }, blank), ...below];

  // Open one at the target.
  let at = rest.findIndex((row) => row.number >= target.line);
  if (at === -1) at = rest.length;
  // Next to where it was, on either side of the gap: the same place.
  if (
    target.line >= block.first - before &&
    target.line <= block.last + 1 + after
  )
    at = above.length;
  const top = rest.slice(0, at);
  const bottom = rest.slice(at);
  let space = 0;
  while (isBlank(top[top.length - 1])) {
    top.pop();
    space++;
  }
  while (isBlank(bottom[0])) {
    bottom.shift();
    space++;
  }
  const up = top[top.length - 1];
  const down = bottom[0];
  const loose = up && down ? space > 0 : before + after > 0;
  const between = (a: Row | undefined, b: Row | undefined): Row[] => {
    if (!a || !b) return [];
    const inside =
      a.block?.kind === "list" && b.block?.kind === "list"
        ? up?.block?.kind === "list" && down?.block?.kind === "list" && loose
        : loose || needsBlank(a, b);
    return inside ? [blank()] : [];
  };
  const out = [
    ...top,
    ...between(up, moved[0]),
    ...moved,
    ...between(moved[moved.length - 1], down),
    ...bottom,
    // The empty lines the note ends with stay at its end.
    ...(next ? [] : Array.from({ length: after }, blank)),
  ];
  const number = list ? ITEM.exec(moved[0].text)?.[2] : undefined;
  if (number) {
    const source = [prev, next].find((row) => row?.block?.kind === "list");
    if (source) renumber(out, out.indexOf(source), Number(number));
    // In the list it left, that has counted it too.
    const mark = ITEM.exec(moved[0].text)?.[2];
    const alone = !source || !sameList(out, source, moved[0]);
    if (mark && alone) renumber(out, out.indexOf(moved[0]), null);
  }

  const value = out.map((row) => row.text).join("\n");
  if (value === doc.toString()) return null;
  return {
    value,
    map: (pos) => {
      const line = doc.lineAt(pos);
      let start = 0;
      for (const row of out) {
        if (row.number === line.number) {
          const delta = row.text.length - line.length;
          return (
            start +
            Math.max(0, Math.min(row.text.length, pos - line.from + delta))
          );
        }
        start += row.text.length + 1;
      }
      return Math.min(pos, value.length);
    },
  };
}

/** Where one step up or down takes `block`: past its sibling, or out of the item it is in. */
export function neighbourTarget(
  state: EditorState,
  block: LiveBlock,
  direction: 1 | -1,
): BlockTarget | null {
  const { parent } = block;
  const siblings = liveBlocks(state).filter((b) => b.parent === parent);
  let at = siblings.indexOf(block) + direction;
  const list = block.kind === "list";
  // Text passes a list as a whole: it would split it otherwise.
  while (
    !list &&
    siblings[at]?.kind === "list" &&
    siblings[at + direction]?.kind === "list"
  ) {
    at += direction;
  }
  const sibling = siblings[at];
  const past = sibling ?? parent;
  if (!past) return null;
  return {
    line: direction === 1 ? past.last + 1 : past.first,
    indent: past.kind === "list" ? past.indent : 0,
  };
}
