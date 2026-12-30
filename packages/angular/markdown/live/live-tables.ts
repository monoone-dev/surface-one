import {
  EditorSelection,
  type EditorState,
  type Extension,
  type Range,
  StateField,
  type Transaction,
} from "@codemirror/state";
import {
  Decoration,
  type DecorationSet,
  EditorView,
  WidgetType,
} from "@codemirror/view";
import { redo, undo } from "@codemirror/commands";
import { syntaxTree } from "@codemirror/language";
import type { SyntaxNode, Tree } from "@lezer/common";
import { BULK_PARSE_MS, parseBudget, parsedTree } from "./live-parse";
import { isRevealed, revealedCarets } from "./live-reveal";

type Align = "left" | "center" | "right" | null;

type InlinePiece =
  | string
  | {
      readonly tag: "strong" | "em" | "del" | "mark" | "code" | "link";
      readonly children: readonly InlinePiece[];
    };

/** A cell's place, counted from the table's start. */
interface TableCell {
  /** Its text, without the spaces around it. */
  readonly from: number;
  readonly to: number;
  /** The markdown it is edited as (`\\|` shown as `|`). */
  readonly raw: string;
  readonly content: readonly InlinePiece[];
  /** What a first character needs around it: the row is written short, or without outer pipes. */
  readonly lead: string;
  readonly trail: string;
}

interface TableModel {
  readonly align: readonly Align[];
  readonly header: readonly TableCell[];
  readonly rows: readonly (readonly TableCell[])[];
}

const INITIAL_PARSE_CHARS = 50_000;
const PARSE_AHEAD_CHARS = 2_000;
/** A row before it is drawn; only the scrollbar reads it. */
const ROW_ESTIMATE = 44;
const SKIPPED_INLINE = new Set([
  "EmphasisMark",
  "StrikethroughMark",
  "HighlightMark",
  "CodeMark",
  "LinkMark",
  "URL",
  "LinkTitle",
  "LinkLabel",
]);
const INLINE_TAGS = {
  StrongEmphasis: "strong",
  Emphasis: "em",
  Strikethrough: "del",
  Highlight: "mark",
} as const;
const CELL_TAGS = {
  strong: "strong",
  em: "em",
  del: "del",
  mark: "mark",
  code: "code",
  link: "span",
} as const;

const escapeCell = (text: string) =>
  text.replace(/\s*\n\s*/g, " ").replace(/\|/g, "\\|");
const unescapeCell = (text: string) => text.replace(/\\\|/g, "|");

/** What an editor hears from the cell being edited, as if it were the text around it. */
export interface TableCellHost {
  readonly onKeydown: (event: KeyboardEvent) => void;
  readonly onSelection: () => void;
}

interface ActiveCell {
  readonly wrap: HTMLElement;
  readonly element: HTMLElement;
  readonly row: number;
  readonly column: number;
}

const widgets = new WeakMap<HTMLElement, TableWidget>();
const active = new WeakMap<EditorView, ActiveCell>();
const hosts = new WeakMap<EditorView, TableCellHost>();

export function setTableCellHost(view: EditorView, host: TableCellHost): void {
  hosts.set(view, host);
}

/** The cell's text; a browser may leave a `<br>` or a no-break space in it. */
const textOf = (element: HTMLElement) =>
  (element.textContent ?? "").replace(/\u00a0/g, " ");

function caretIn(element: HTMLElement): { start: number; end: number } {
  const selection = element.ownerDocument.getSelection();
  const length = textOf(element).length;
  if (!selection?.rangeCount || !element.contains(selection.anchorNode)) {
    return { start: length, end: length };
  }
  const range = selection.getRangeAt(0);
  const before = range.cloneRange();
  before.selectNodeContents(element);
  before.setEnd(range.startContainer, range.startOffset);
  const start = before.toString().length;
  return { start, end: start + range.toString().length };
}

/** Where the moving end of the selection is, counted in the cell's text. */
function headIn(element: HTMLElement): number {
  const selection = element.ownerDocument.getSelection();
  if (!selection?.focusNode || !element.contains(selection.focusNode)) {
    return textOf(element).length;
  }
  const before = element.ownerDocument.createRange();
  before.selectNodeContents(element);
  before.setEnd(selection.focusNode, selection.focusOffset);
  return before.toString().length;
}

function selectIn(element: HTMLElement, start: number, end: number): void {
  element.normalize();
  const node = element.firstChild;
  const selection = element.ownerDocument.getSelection();
  if (!selection) return;
  if (!node) {
    selection.collapse(element, 0);
    return;
  }
  const length = node.textContent?.length ?? 0;
  selection.setBaseAndExtent(
    node,
    Math.min(start, length),
    node,
    Math.min(end, length),
  );
}

class TableWidget extends WidgetType {
  constructor(
    private readonly source: string,
    readonly model: TableModel,
  ) {
    super();
  }

  override eq(other: TableWidget): boolean {
    return other.source === this.source;
  }

  override get estimatedHeight(): number {
    return (this.model.rows.length + 1) * ROW_ESTIMATE;
  }

  cellAt(row: number, column: number): TableCell | undefined {
    return (row === 0 ? this.model.header : this.model.rows[row - 1])?.[column];
  }

  override toDOM(view: EditorView): HTMLElement {
    const wrap = document.createElement("div");
    wrap.className = "cm-md-table";
    const table = document.createElement("table");
    table.append(
      document.createElement("thead"),
      document.createElement("tbody"),
    );
    wrap.append(table);
    this.fill(wrap, view);
    listen(wrap, view);
    return wrap;
  }

  // The same table changes cell by cell, so the one being edited keeps its focus and its caret.
  override updateDOM(dom: HTMLElement, view: EditorView): boolean {
    this.fill(dom, view);
    view.requestMeasure();
    return true;
  }

  private fill(wrap: HTMLElement, view: EditorView): void {
    const before = widgets.get(wrap);
    widgets.set(wrap, this);
    const [head, body] =
      wrap.querySelectorAll<HTMLTableSectionElement>("thead, tbody");
    this.fillRow(view, wrap, head, 0, 0, this.model.header, before);
    this.model.rows.forEach((row, i) =>
      this.fillRow(view, wrap, body, i, i + 1, row, before),
    );
    while (body.rows.length > this.model.rows.length) body.deleteRow(-1);
  }

  private fillRow(
    view: EditorView,
    wrap: HTMLElement,
    section: HTMLTableSectionElement,
    index: number,
    row: number,
    cells: readonly TableCell[],
    before: TableWidget | undefined,
  ): void {
    const tr = section.rows[index] ?? section.insertRow();
    const editing = active.get(view);
    cells.forEach((cell, column) => {
      let el = tr.cells[column] as HTMLElement | undefined;
      const align = this.model.align[column];
      if (el && editing?.element === el && editing.wrap === wrap) {
        // Typed here already; anything else (undo, a command) wrote it from outside.
        if (textOf(el).trim() !== cell.raw.trim()) {
          el.textContent = cell.raw;
          selectIn(el, cell.raw.length, cell.raw.length);
        }
      } else if (!el || before?.cellAt(row, column)?.raw !== cell.raw) {
        el ??= tr.appendChild(document.createElement(row === 0 ? "th" : "td"));
        el.replaceChildren();
        appendInline(el, cell.content);
      }
      for (const side of ["center", "right"] as const) {
        el.classList.toggle(`cm-md-table-${side}`, align === side);
      }
    });
    while (tr.cells.length > cells.length) tr.deleteCell(-1);
  }

  override ignoreEvent(): boolean {
    return true;
  }
}

function placeOf(cell: Element): { row: number; column: number } {
  const td = cell as HTMLTableCellElement;
  return {
    row: (td.parentElement as HTMLTableRowElement).rowIndex,
    column: td.cellIndex,
  };
}

function editCell(
  view: EditorView,
  wrap: HTMLElement,
  element: HTMLElement,
): void {
  if (active.get(view)?.element === element) return;
  leaveCell(view);
  const { row, column } = placeOf(element);
  const cell = widgets.get(wrap)?.cellAt(row, column);
  if (!cell) return;
  active.set(view, { wrap, element, row, column });
  element.contentEditable = "plaintext-only";
  // Engines without it fall back to the plain kind; a paste is flattened below either way.
  if (element.contentEditable !== "plaintext-only") {
    element.contentEditable = "true";
  }
  element.setAttribute("role", "textbox");
  const name = widgets.get(wrap)?.cellAt(0, column)?.raw.trim();
  if (name) element.setAttribute("aria-label", name);
  if (element.textContent !== cell.raw || element.childElementCount > 0) {
    element.textContent = cell.raw;
  }
}

function leaveCell(view: EditorView): void {
  const cell = active.get(view);
  if (!cell) return;
  active.delete(view);
  const { element, wrap, row, column } = cell;
  for (const name of ["contenteditable", "role", "aria-label"]) {
    element.removeAttribute(name);
  }
  const now = widgets.get(wrap)?.cellAt(row, column);
  if (now) {
    element.replaceChildren();
    appendInline(element, now.content);
  }
}

function focusCell(
  view: EditorView,
  wrap: HTMLElement,
  row: number,
  column: number,
  caret: "start" | "end" | "all",
): boolean {
  const element = wrap.querySelectorAll("tr")[row]?.cells[column];
  if (!element) return false;
  editCell(view, wrap, element);
  element.focus();
  const { length } = textOf(element);
  selectIn(
    element,
    caret === "end" ? length : 0,
    caret === "start" ? 0 : length,
  );
  element.scrollIntoView({ block: "nearest", inline: "nearest" });
  hosts.get(view)?.onSelection();
  return true;
}

/** Writes the cell's text into the document: one small change, on the editor's own history. */
function commitCell(view: EditorView): void {
  const cell = active.get(view);
  const model = cell && widgets.get(cell.wrap)?.cellAt(cell.row, cell.column);
  if (!cell || !model || view.state.readOnly) return;
  const text = textOf(cell.element).trim();
  if (text === model.raw.trim()) return;
  const start = view.posAtDOM(cell.wrap);
  // An emptied cell of a row without outer pipes would take the column with it.
  const insert = model.lead + (escapeCell(text) || " ") + model.trail;
  view.dispatch({
    changes: { from: start + model.from, to: start + model.to, insert },
    userEvent: "input.type",
  });
}

/** Leaves the table for the text after it, which a blank line has to set apart. */
function leaveTable(view: EditorView, wrap: HTMLElement, below: boolean): void {
  const start = view.posAtDOM(wrap);
  const { doc } = view.state;
  const table = tableAt(view.state, start);
  leaveCell(view);
  view.focus();
  if (!below || !table) {
    if (start > 0) {
      view.dispatch({ selection: { anchor: start - 1 }, scrollIntoView: true });
    }
    return;
  }
  const end = doc.lineAt(table.to).to;
  const after = doc.sliceString(end, end + 2);
  const missing = after.startsWith("\n\n")
    ? ""
    : after === "\n" || after === ""
      ? "\n".repeat(2 - after.length)
      : "";
  view.dispatch({
    ...(missing
      ? { changes: { from: end + after.length, insert: missing } }
      : {}),
    selection: { anchor: Math.min(end + 2, doc.length + missing.length) },
    scrollIntoView: true,
    userEvent: missing ? "input" : "select",
  });
}

function addRow(view: EditorView, wrap: HTMLElement): void {
  const table = tableAt(view.state, view.posAtDOM(wrap));
  const columns = widgets.get(wrap)?.model.header.length ?? 1;
  if (!table) return;
  view.dispatch({
    changes: {
      from: view.state.doc.lineAt(table.to).to,
      insert: emptyRow(columns),
    },
    userEvent: "input",
  });
}

/** Whether the caret is on the cell's first (`-1`) or last (`1`) visual line. */
function atEdgeLine(element: HTMLElement, direction: 1 | -1): boolean {
  const selection = element.ownerDocument.getSelection();
  if (!selection?.focusNode) return true;
  const head = element.ownerDocument.createRange();
  head.setStart(selection.focusNode, selection.focusOffset);
  const caret = head.getClientRects()[0];
  if (!caret) return true;
  const text = element.ownerDocument.createRange();
  text.selectNodeContents(element);
  const box = text.getBoundingClientRect();
  return direction === -1
    ? caret.top < box.top + caret.height / 2
    : caret.bottom > box.bottom - caret.height / 2;
}

function moveToEdge(
  element: HTMLElement,
  edge: "start" | "end",
  extend: boolean,
): void {
  const selection = element.ownerDocument.getSelection();
  if (!selection) return;
  element.normalize();
  // In the text itself: only there does the caret have a box to tell its line by.
  const text = [...element.childNodes].find((n) => n.nodeType === n.TEXT_NODE);
  const offset = edge === "end" ? (text?.textContent?.length ?? 0) : 0;
  if (extend && selection.rangeCount) selection.extend(text ?? element, offset);
  else selection.collapse(text ?? element, offset);
}

const isApple = () => /Mac|iP(?:hone|ad|od)/.test(navigator.platform);

/**
 * Keeps the caret and the selection inside the cell. A browser takes them on into the document
 * around it (Safari with every key, all of them with select-all), and what is typed next would
 * land there. Returns whether the key was handled.
 */
function holdSelection(
  view: EditorView,
  element: HTMLElement,
  event: KeyboardEvent,
): boolean {
  const selection = element.ownerDocument.getSelection();
  const { key, shiftKey, altKey, ctrlKey, metaKey } = event;
  const modified = altKey || ctrlKey || metaKey;
  if (key.toLowerCase() === "a" && !altKey && !shiftKey) {
    if (isApple() ? !metaKey || ctrlKey : !ctrlKey || metaKey) return false;
    const { start, end } = caretIn(element);
    // The cell first, then everything, like a block in Notion.
    if (start === 0 && end === textOf(element).length) {
      leaveCell(view);
      view.focus();
      view.dispatch({
        selection: { anchor: 0, head: view.state.doc.length },
        userEvent: "select",
      });
    } else {
      selectIn(element, 0, textOf(element).length);
    }
    return true;
  }
  const back = key === "Home" || key === "ArrowUp" || key === "ArrowLeft";
  const edge = back ? "start" : "end";
  switch (key) {
    case "Home":
    case "End":
      if (modified) moveToEdge(element, edge, shiftKey);
      else {
        selection?.modify(
          shiftKey ? "extend" : "move",
          back ? "backward" : "forward",
          "lineboundary",
        );
      }
      return true;
    case "ArrowUp":
    case "ArrowDown":
      if (!modified && (!shiftKey || !atEdgeLine(element, back ? -1 : 1))) {
        return false;
      }
      moveToEdge(element, edge, shiftKey);
      return true;
    case "ArrowLeft":
    case "ArrowRight": {
      // Unmodified, at the edge, they step to the next cell.
      if (!modified && !shiftKey) return false;
      const head = headIn(element);
      return head === (back ? 0 : textOf(element).length);
    }
    default:
      return false;
  }
}

function onCellKeydown(
  view: EditorView,
  cell: ActiveCell,
  event: KeyboardEvent,
): void {
  if (event.isComposing) return;
  const { wrap, row, column, element } = cell;
  const model = widgets.get(wrap)?.model;
  if (!model) return;
  const mod = event.metaKey || event.ctrlKey;
  const key = event.key.toLowerCase();
  if (mod && !event.altKey && (key === "z" || key === "y")) {
    event.preventDefault();
    event.stopPropagation();
    (key === "y" || event.shiftKey ? redo : undo)(view);
    // The change may have taken the whole table away.
    if (!element.isConnected) {
      active.delete(view);
      view.focus();
    }
    return;
  }
  hosts.get(view)?.onKeydown(event);
  if (event.defaultPrevented) return;
  // macOS's own names for the arrows.
  const emacs = isApple() && event.ctrlKey && !event.metaKey && !event.altKey;
  const lineStep = emacs && (key === "p" ? -1 : key === "n" ? 1 : 0);
  if (lineStep && atEdgeLine(element, lineStep)) {
    event.preventDefault();
    moveToEdge(element, lineStep < 0 ? "start" : "end", event.shiftKey);
    return;
  }
  if (holdSelection(view, element, event)) {
    event.preventDefault();
    return;
  }
  if (mod || event.altKey) return;

  const columns = model.header.length;
  const rows = model.rows.length;
  const caret = caretIn(element);
  const go = (to: () => boolean | void) => {
    event.preventDefault();
    to();
  };
  const step = (by: 1 | -1, place: "start" | "end" | "all") => {
    const index = row * columns + column + by;
    if (index < 0) return leaveTable(view, wrap, false);
    if (index >= (rows + 1) * columns) addRow(view, wrap);
    focusCell(view, wrap, Math.floor(index / columns), index % columns, place);
  };
  switch (event.key) {
    case "Tab":
      go(() => step(event.shiftKey ? -1 : 1, "all"));
      return;
    case "Enter":
      go(() =>
        row < rows
          ? focusCell(view, wrap, row + 1, column, "end")
          : leaveTable(view, wrap, true),
      );
      return;
    case "Escape": {
      // The table's source, for what the cells cannot do: columns, alignment, removing a row.
      const at = view.posAtDOM(wrap) + (cellOffset(cell) ?? 0);
      go(() => {
        event.stopPropagation();
        leaveCell(view);
        view.focus();
        view.dispatch({ selection: { anchor: at }, scrollIntoView: true });
      });
      return;
    }
    case "ArrowUp":
    case "ArrowDown": {
      const by = event.key === "ArrowUp" ? -1 : 1;
      if (event.shiftKey || !atEdgeLine(element, by)) return;
      const next = row + by;
      if (next < 0) go(() => leaveTable(view, wrap, false));
      else if (next > rows) go(() => leaveTable(view, wrap, true));
      else go(() => focusCell(view, wrap, next, column, "end"));
      return;
    }
    case "ArrowLeft":
      if (!event.shiftKey && caret.end === 0) go(() => step(-1, "end"));
      return;
    case "ArrowRight":
      if (
        !event.shiftKey &&
        caret.start === textOf(element).length &&
        row * columns + column + 1 < (rows + 1) * columns
      ) {
        go(() => step(1, "start"));
      }
      return;
  }
}

function cellOffset(cell: ActiveCell): number | undefined {
  return widgets.get(cell.wrap)?.cellAt(cell.row, cell.column)?.from;
}

function listen(wrap: HTMLElement, view: EditorView): void {
  const current = (event: Event): ActiveCell | null => {
    const cell = active.get(view);
    return cell && cell.element.contains(event.target as Node) ? cell : null;
  };
  wrap.addEventListener("mousedown", (event) => {
    if (event.button !== 0 || view.state.readOnly) return;
    const element = (event.target as HTMLElement | null)?.closest("th, td");
    // Editable before the browser places the caret, so it lands where the pointer is.
    if (element) editCell(view, wrap, element as HTMLElement);
  });
  wrap.addEventListener("keydown", (event) => {
    const cell = current(event);
    if (cell) onCellKeydown(view, cell, event);
  });
  wrap.addEventListener("input", (event) => {
    if (current(event) && !(event as InputEvent).isComposing) commitCell(view);
  });
  wrap.addEventListener("compositionend", (event) => {
    if (current(event)) commitCell(view);
  });
  wrap.addEventListener("beforeinput", (event) => {
    if (!current(event)) return;
    if (/^(?:insertParagraph|insertLineBreak|format)/.test(event.inputType)) {
      event.preventDefault();
    } else if (event.inputType === "historyUndo") {
      event.preventDefault();
      undo(view);
    } else if (event.inputType === "historyRedo") {
      event.preventDefault();
      redo(view);
    }
  });
  wrap.addEventListener("paste", (event) => {
    const text = event.clipboardData?.getData("text/plain");
    if (!current(event) || text === undefined) return;
    event.preventDefault();
    // Deprecated, but the one insertion that lands in the native editing host.
    wrap.ownerDocument.execCommand(
      "insertText",
      false,
      text.trim().replace(/\s*\n\s*/g, " "),
    );
  });
  for (const type of ["keyup", "mouseup"] as const) {
    wrap.addEventListener(type, (event) => {
      if (current(event)) hosts.get(view)?.onSelection();
    });
  }
  wrap.addEventListener("focusout", (event) => {
    if (current(event) && event.relatedTarget !== event.target) {
      // Not while the window itself loses focus: the cell gets it back.
      if (wrap.ownerDocument.activeElement !== event.target) leaveCell(view);
    }
  });
}

/** The selection of the cell being edited, as document positions. */
export function tableCellSelection(
  view: EditorView,
): { readonly from: number; readonly to: number } | null {
  const cell = active.get(view);
  const model = cell && widgets.get(cell.wrap)?.cellAt(cell.row, cell.column);
  if (!cell || !model) return null;
  const text = textOf(cell.element);
  const { start, end } = caretIn(cell.element);
  const base = view.posAtDOM(cell.wrap) + model.from + model.lead.length;
  return {
    from: base + escapeCell(text.slice(0, start)).length,
    to: base + escapeCell(text.slice(0, end)).length,
  };
}

/**
 * Applies a command's edit inside the cell being edited. `null` when no cell is; `false` when
 * the edit reaches outside it (a heading or a list cannot live in a cell).
 */
export function editTableCell(
  view: EditorView,
  next: string,
  from: number,
  to: number,
): boolean | null {
  const cell = active.get(view);
  const model = cell && widgets.get(cell.wrap)?.cellAt(cell.row, cell.column);
  if (!cell || !model) return null;
  const { doc } = view.state;
  const start = view.posAtDOM(cell.wrap) + model.from;
  const after = doc.length - (start + model.to - model.from);
  const text = next.slice(start, next.length - after);
  if (
    model.lead ||
    model.trail ||
    text.includes("\n") ||
    next.length < start + after ||
    next.slice(0, start) !== doc.sliceString(0, start) ||
    next.slice(next.length - after) !== doc.sliceString(doc.length - after)
  ) {
    return false;
  }
  const plain = (end: number) =>
    unescapeCell(text.slice(0, Math.max(0, end - start))).length;
  cell.element.textContent = unescapeCell(text);
  cell.element.focus();
  selectIn(cell.element, plain(from), plain(to));
  commitCell(view);
  return true;
}

export function isEditingTableCell(view: EditorView): boolean {
  return active.has(view);
}

/** The arrows walk from the text into a rendered table's first or last row. */
export function enterTable(view: EditorView, direction: 1 | -1): boolean {
  const { main, ranges } = view.state.selection;
  if (view.state.readOnly || ranges.length > 1 || !main.empty) return false;
  const next = view.moveVertically(main, direction === 1).head;
  const line = view.state.doc.lineAt(main.head);
  if (next >= line.from && next <= line.to && next !== main.head) {
    const from = view.coordsAtPos(main.head);
    const to = view.coordsAtPos(next);
    // Another visual line of the same paragraph.
    if (from && to && Math.abs(from.top - to.top) > 2) return false;
  }
  const beside =
    direction === 1
      ? line.number < view.state.doc.lines && line.to + 1
      : line.number > 1 && line.from - 1;
  if (beside === false) return false;
  return focusTableAt(view, beside, direction);
}

/** Puts the caret in the first (or, going up, the last) row of the table at `pos`. */
export function focusTableAt(
  view: EditorView,
  pos: number,
  direction: 1 | -1 = 1,
): boolean {
  let found = false;
  view.state.field(tableDecorations).between(pos, pos, (from) => {
    const wrap = [
      ...view.contentDOM.querySelectorAll<HTMLElement>(".cm-md-table"),
    ].find((el) => view.posAtDOM(el) === from);
    if (wrap) {
      const rows = widgets.get(wrap)?.model.rows.length ?? 0;
      found = focusCell(view, wrap, direction === 1 ? 0 : rows, 0, "end");
    }
    return false;
  });
  return found;
}

function appendInline(parent: HTMLElement, pieces: readonly InlinePiece[]) {
  for (const piece of pieces) {
    if (typeof piece === "string") {
      parent.append(piece);
      continue;
    }
    const el = document.createElement(CELL_TAGS[piece.tag]);
    if (piece.tag === "link") {
      el.className = "cm-md-link";
    }
    if (piece.tag === "mark") {
      el.className = "cm-md-highlight";
    }
    appendInline(el, piece.children);
    parent.append(el);
  }
}

function inlineOf(
  state: EditorState,
  node: SyntaxNode,
  from: number,
  to: number,
): InlinePiece[] {
  const out: InlinePiece[] = [];
  const text = (a: number, b: number) => {
    if (b > a) {
      out.push(state.doc.sliceString(a, b));
    }
  };
  let pos = from;
  for (let child = node.firstChild; child; child = child.nextSibling) {
    if (child.to <= from || child.from >= to) {
      continue;
    }
    text(pos, child.from);
    pos = child.to;
    const name = child.name;
    if (SKIPPED_INLINE.has(name)) {
      continue;
    }
    if (name in INLINE_TAGS) {
      out.push({
        tag: INLINE_TAGS[name as keyof typeof INLINE_TAGS],
        children: inlineOf(state, child, child.from, child.to),
      });
    } else if (name === "InlineCode") {
      const marks = child.getChildren("CodeMark");
      const start = marks[0]?.to ?? child.from;
      const end = marks.length > 1 ? marks[marks.length - 1].from : child.to;
      out.push({
        tag: "code",
        children: [state.doc.sliceString(start, end).replace(/\\\|/g, "|")],
      });
    } else if (name === "Link" || name === "Image") {
      const marks = child.getChildren("LinkMark");
      const start = marks[0]?.to ?? child.from;
      const end = marks[1]?.from ?? child.to;
      const label = inlineOf(state, child, start, end);
      if (name === "Link") {
        out.push({ tag: "link", children: label });
      } else {
        out.push(...label);
      }
    } else if (name === "Escape") {
      text(child.from + 1, child.to);
    } else {
      text(child.from, child.to);
    }
  }
  text(pos, to);
  return out;
}

function rowCells(
  state: EditorState,
  row: SyntaxNode,
  tableFrom: number,
  columns = 0,
): TableCell[] {
  const nodes = row.getChildren("TableCell");
  const segments = rowSegments(state, row);
  const pipes = row.getChildren("TableDelimiter");
  const opens = pipes.length > 0 && pipes[0].from === row.from;
  const closes =
    pipes.length > 0 &&
    state.sliceDoc(pipes[pipes.length - 1].to, row.to).trim() === "";
  const cells = segments.map((segment, i): TableCell => {
    const { from, to } = cellContent(state, segment);
    const node = nodes.find(
      (c) => c.from >= segment.from && c.to <= segment.to,
    );
    const empty = from === to;
    return {
      from: from - tableFrom,
      to: to - tableFrom,
      raw: unescapeCell(state.sliceDoc(from, to)),
      content: node ? inlineOf(state, node, node.from, node.to) : [],
      lead: i === 0 && !opens ? "| " : "",
      trail:
        i === segments.length - 1 && !closes
          ? " |"
          : empty && from === segment.to
            ? " "
            : "",
    };
  });
  // A short row: its missing cells are written after it once one of them gets text.
  const end = row.to - tableFrom;
  while (cells.length < columns) {
    const missing = cells.length - segments.length;
    cells.push({
      from: end,
      to: end,
      raw: "",
      content: [],
      lead: `${closes ? "" : " |"}${"  |".repeat(missing)} `,
      trail: " |",
    });
  }
  return cells;
}

function alignments(source: string): Align[] {
  return source
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((spec) => {
      const s = spec.trim();
      const left = s.startsWith(":");
      const right = s.endsWith(":");
      return left && right ? "center" : right ? "right" : left ? "left" : null;
    });
}

function tableModel(state: EditorState, table: SyntaxNode): TableModel | null {
  const headerNode = table.getChild("TableHeader");
  const delimiter = table.getChild("TableDelimiter");
  if (!headerNode || !delimiter) {
    return null;
  }
  const header = rowCells(state, headerNode, table.from);
  const columns = header.length;
  return {
    align: alignments(state.doc.sliceString(delimiter.from, delimiter.to)),
    header,
    rows: table
      .getChildren("TableRow")
      .map((row) =>
        rowCells(state, row, table.from, columns).slice(0, columns),
      ),
  };
}

function isComplete(state: EditorState, tree: Tree, node: SyntaxNode) {
  const { doc } = state;
  if (tree.length >= doc.length) {
    return true;
  }
  const next = node.to < doc.length ? doc.lineAt(node.to + 1).to : doc.length;
  return tree.length > next;
}

function buildTables(state: EditorState, tree: Tree): DecorationSet {
  const out: Range<Decoration>[] = [];
  for (let node = tree.topNode.firstChild; node; node = node.nextSibling) {
    if (node.name !== "Table" || !isComplete(state, tree, node)) {
      continue;
    }
    const from = state.doc.lineAt(node.from).from;
    const to = state.doc.lineAt(node.to).to;
    if (isRevealed(state, from, to)) {
      continue;
    }
    const model = tableModel(state, node);
    if (model) {
      const widget = new TableWidget(state.doc.sliceString(from, to), model);
      out.push(Decoration.replace({ widget, block: true }).range(from, to));
    }
  }
  return Decoration.set(out);
}

function changedUpTo(tr: Transaction): number {
  let end = 0;
  tr.changes.iterChangedRanges((_fa, _ta, _fb, toB) => {
    end = Math.max(end, toB);
  });
  return Math.min(tr.state.doc.length, end + PARSE_AHEAD_CHARS);
}

const tableDecorations = StateField.define<DecorationSet>({
  create(state) {
    const upto = Math.min(state.doc.length, INITIAL_PARSE_CHARS);
    return buildTables(state, parsedTree(state, upto, BULK_PARSE_MS));
  },
  update(decorations, tr) {
    const revealChanged =
      revealedCarets(tr.startState) !== revealedCarets(tr.state);
    const treeChanged = syntaxTree(tr.startState) !== syntaxTree(tr.state);
    if (!tr.docChanged && !revealChanged && !treeChanged) {
      return decorations;
    }
    const tree = tr.docChanged
      ? parsedTree(tr.state, changedUpTo(tr), parseBudget([tr]))
      : syntaxTree(tr.state);
    return buildTables(tr.state, tree);
  },
  provide: (field) => EditorView.decorations.from(field),
});

interface CellRange {
  readonly from: number;
  readonly to: number;
}

function rowSegments(state: EditorState, row: SyntaxNode): CellRange[] {
  const bounds = [row.from];
  for (const pipe of row.getChildren("TableDelimiter")) {
    bounds.push(pipe.from, pipe.to);
  }
  bounds.push(row.to);
  const segments: CellRange[] = [];
  for (let i = 0; i < bounds.length; i += 2) {
    segments.push({ from: bounds[i], to: bounds[i + 1] });
  }
  const blank = (s: CellRange) =>
    state.doc.sliceString(s.from, s.to).trim() === "";
  if (segments.length > 1 && blank(segments[0])) {
    segments.shift();
  }
  if (segments.length > 1 && blank(segments[segments.length - 1])) {
    segments.pop();
  }
  return segments;
}

function tableAt(state: EditorState, pos: number): SyntaxNode | null {
  const tree = syntaxTree(state);
  for (let node = tree.topNode.firstChild; node; node = node.nextSibling) {
    if (node.name !== "Table") {
      continue;
    }
    const from = state.doc.lineAt(node.from).from;
    const to = state.doc.lineAt(node.to).to;
    if (pos >= from && pos <= to) {
      return node;
    }
    if (from > pos) {
      return null;
    }
  }
  return null;
}

function cellContent(state: EditorState, cell: CellRange): CellRange {
  const text = state.doc.sliceString(cell.from, cell.to);
  const lead = text.length - text.trimStart().length;
  const trail = text.length - text.trimEnd().length;
  if (lead + trail >= text.length) {
    const at = Math.min(cell.from + 1, cell.to);
    return { from: at, to: at };
  }
  return { from: cell.from + lead, to: cell.to - trail };
}

const emptyRow = (columns: number) =>
  `\n|${"  |".repeat(Math.max(columns, 1))}`;

function targetCell(
  cells: readonly CellRange[],
  head: number,
  direction: 1 | -1,
): number {
  const current = cells.findIndex((c) => head >= c.from && head <= c.to);
  if (current !== -1) {
    return current + direction;
  }
  if (direction === 1) {
    const next = cells.findIndex((c) => c.from > head);
    return next === -1 ? cells.length : next;
  }
  let previous = -1;
  cells.forEach((c, i) => {
    if (c.to < head) {
      previous = i;
    }
  });
  return previous;
}

// Tab/Shift-Tab inside a GFM table walk its cells like Notion/Obsidian instead of indenting the row,
// which would turn the row into a code block and break the table.
export function moveTableCell(view: EditorView, direction: 1 | -1): boolean {
  const { state } = view;
  if (state.readOnly || state.selection.ranges.length > 1) {
    return false;
  }
  const head = state.selection.main.head;
  const table = tableAt(state, head);
  if (!table) {
    return false;
  }
  const rows = [
    table.getChild("TableHeader"),
    ...table.getChildren("TableRow"),
  ].filter((row): row is SyntaxNode => row !== null);
  if (rows.length === 0) {
    return false;
  }
  const columns = rowSegments(state, rows[0]).length;
  const cells = rows.flatMap((row) => rowSegments(state, row));
  const target = targetCell(cells, head, direction);
  if (target < 0) {
    return true;
  }
  if (target < cells.length) {
    const content = cellContent(state, cells[target]);
    view.dispatch({
      selection: EditorSelection.single(content.from, content.to),
      scrollIntoView: true,
      userEvent: "select",
    });
    return true;
  }
  // After the delimiter row at least: a header alone has no row below it yet.
  const end = state.doc.lineAt(table.to).to;
  const insert = emptyRow(columns);
  view.dispatch({
    changes: { from: end, insert },
    selection: EditorSelection.cursor(end + 3),
    scrollIntoView: true,
    userEvent: "input",
  });
  return true;
}

export const liveTables: Extension = tableDecorations;
