import type { EditorState, Extension } from "@codemirror/state";
import { Facet } from "@codemirror/state";
import {
  Decoration,
  type DecorationSet,
  EditorView,
  ViewPlugin,
  type ViewUpdate,
} from "@codemirror/view";
import { syntaxTree } from "@codemirror/language";

import {
  MARKDOWN_ICON,
  type MarkdownBlockLabels,
  type MarkdownToolbarLabels,
} from "../markdown-editor-core";
import { BlockMenu, type BlockMenuItem } from "./live-block-menu";
import { ancestorNamed, blockPrefix } from "./live-blocks";
import { blockAtLine } from "./live-move";
import { focusTableAt } from "./live-tables";

// `/` on a line opens the list of blocks, and an empty line with the caret says so.

export interface BlockToolLabels {
  readonly toolbar: MarkdownToolbarLabels;
  readonly blocks: MarkdownBlockLabels;
}

export const blockToolLabels = Facet.define<
  BlockToolLabels,
  BlockToolLabels | null
>({ combine: (values) => values[0] ?? null });

const SLASH_ITEMS = [
  ["text", "paragraph"],
  ["heading1", "h1 #"],
  ["heading2", "h2 ##"],
  ["heading3", "h3 ###"],
  ["bulleted", "ul list -"],
  ["numbered", "ol list 1."],
  ["task", "todo check []"],
  ["quote", ">"],
  ["codeBlock", "code pre ```"],
  ["table", "grid |"],
  ["divider", "hr rule ---"],
] as const;
type SlashId = (typeof SLASH_ITEMS)[number][0];

function slashItems(labels: BlockToolLabels, query: string): BlockMenuItem[] {
  const words = query.toLowerCase();
  return SLASH_ITEMS.map(([id, keywords]) => ({
    id,
    keywords,
    label:
      id === "text" || id === "table" || id === "divider"
        ? labels.blocks[id]
        : labels.toolbar[id],
    icon: MARKDOWN_ICON[id],
  })).filter(({ label, keywords }) =>
    `${label} ${keywords}`
      .toLowerCase()
      .split(" ")
      .concat(label.toLowerCase())
      .some((word) => word.startsWith(words)),
  );
}

const MARKS: Partial<Record<SlashId, string>> = {
  heading1: "# ",
  heading2: "## ",
  heading3: "### ",
  bulleted: "- ",
  numbered: "1. ",
  task: "- [ ] ",
  quote: "> ",
};
const LISTS: ReadonlySet<SlashId> = new Set(["bulleted", "numbered", "task"]);
const TABLE = ["|  |  |  |", "| --- | --- | --- |", "|  |  |  |", "|  |  |  |"];

/** Puts block `id` where `from`–`to` (the `/` and what follows it) is. */
function insertBlock(
  view: EditorView,
  from: number,
  to: number,
  id: SlashId,
): void {
  const { state } = view;
  const line = state.doc.lineAt(from);
  const prefix = blockPrefix(state, from);
  const quotes = prefix?.marks.filter((mark) => mark.name === "QuoteMark");
  const quote = quotes?.[quotes.length - 1];
  let lead = quote ? `${state.sliceDoc(line.from, quote.to)} ` : "";
  if (!quote && prefix && LISTS.has(id)) {
    lead = /^[ \t]*/.exec(line.text)?.[0] ?? "";
  }
  const start = Math.max(prefix?.to ?? line.from, line.from);
  const fresh = state.sliceDoc(start, from).trim() === "";
  const rest = state.sliceDoc(to, line.to).trim();
  const near = (number: number) =>
    number >= 1 && number <= state.doc.lines && !quote
      ? blockAtLine(state, number)
      : null;

  const before: string[] = [];
  if (!fresh) before.push("", ...(LISTS.has(id) && prefix ? [] : [""]));
  else {
    const above = near(line.number - 1)?.kind;
    const apart =
      id === "table" || id === "divider"
        ? above
        : id === "text" && above && above !== "text" && above !== "heading";
    if (apart) before.push("");
  }

  // `|` is where the caret goes.
  let lines: string[];
  let caretLine = 0;
  switch (id) {
    case "codeBlock":
      lines = ["```", rest, "```"];
      caretLine = 1;
      break;
    case "table":
      lines = [...TABLE, ...(rest ? ["", rest] : [])];
      break;
    case "divider":
      lines = ["---", rest];
      caretLine = 1;
      break;
    default:
      lines = [(MARKS[id] ?? "") + rest];
  }
  const below = near(line.number + 1)?.kind;
  if (
    below &&
    (id === "table" || ((LISTS.has(id) || id === "quote") && below === "text"))
  ) {
    lines.push("");
  }

  // A caret in the table would show its source: it waits on the line under it, then goes in.
  if (id === "table" && !below && !rest && line.number === state.doc.lines) {
    lines.push("");
  }

  const all = [...before, ...lines];
  const text = all.map((part, i) =>
    i === 0 && !fresh ? part : (part ? lead : lead.trimEnd()) + part,
  );
  const insert = text.join("\n");
  const at = fresh ? line.from : from;
  const row = before.length + caretLine;
  const offset = text.slice(0, row).reduce((sum, t) => sum + t.length + 1, 0);
  const caret =
    id === "table"
      ? at + offset + TABLE.join(`\n${lead}`).length + lead.length + 1
      : at + offset + text[row].length - rest.length;
  view.dispatch({
    changes: { from: at, to: line.to, insert },
    selection: { anchor: caret },
    scrollIntoView: true,
    userEvent: "input.format",
  });
  if (id === "table") focusTableAt(view, at + offset);
  else view.focus();
}

const CODE = new Set(["FencedCode", "CodeBlock", "HTMLBlock", "CommentBlock"]);

function inCode(state: EditorState, pos: number): boolean {
  const line = state.doc.lineAt(pos);
  const block = ancestorNamed(
    syntaxTree(state).resolveInner(pos, -1),
    (name) => CODE.has(name) || name === "InlineCode",
  );
  return !!block && block.to >= line.from;
}

/** The hint of the line the caret is on, when nothing is written there yet. */
function hintAt(state: EditorState, labels: BlockToolLabels): string | null {
  const { main, ranges } = state.selection;
  if (ranges.length > 1 || !main.empty) return null;
  const line = state.doc.lineAt(main.head);
  if (line.text.trim() === "") {
    // The editor's own placeholder speaks for an empty note.
    if (state.doc.length === 0 && state.facet(ownPlaceholder)) return null;
    return inCode(state, line.from) ? null : labels.blocks.hint;
  }
  const prefix = blockPrefix(state, line.from);
  if (!prefix?.marks.length || prefix.to !== line.to) return null;
  const last = prefix.marks[prefix.marks.length - 1];
  switch (last.name) {
    case "HeaderMark": {
      const level = Math.min(last.to - last.from, 6) as 1 | 2 | 3 | 4 | 5 | 6;
      return labels.toolbar[`heading${level}`];
    }
    case "TaskMarker":
      return labels.blocks.hintTask;
    case "ListMark":
      return labels.blocks.hintList;
    default:
      return labels.blocks.hintQuote;
  }
}

/** Whether the app gave the editor a placeholder of its own. */
export const ownPlaceholder = Facet.define<boolean, boolean>({
  combine: (values) => values.some(Boolean),
});

const lineHints = ViewPlugin.fromClass(
  class {
    decorations: DecorationSet;

    constructor(view: EditorView) {
      this.decorations = this.build(view);
    }

    update(update: ViewUpdate): void {
      if (
        update.docChanged ||
        update.selectionSet ||
        update.focusChanged ||
        update.transactions.some((tr) => tr.reconfigured) ||
        syntaxTree(update.startState) !== syntaxTree(update.state)
      ) {
        this.decorations = this.build(update.view);
      }
    }

    private build(view: EditorView): DecorationSet {
      const labels = view.state.facet(blockToolLabels);
      const hint = labels && view.hasFocus && hintAt(view.state, labels);
      if (!hint) return Decoration.none;
      const line = view.state.doc.lineAt(view.state.selection.main.head);
      return Decoration.set(
        Decoration.line({
          class: line.text.trim() ? "cm-md-hint" : "cm-md-hint cm-md-hint-line",
          attributes: { "data-hint": hint },
        }).range(line.from),
      );
    }
  },
  { decorations: (plugin) => plugin.decorations },
);

const slashMenu = ViewPlugin.fromClass(
  class {
    private from = -1;
    private menu: BlockMenu | null = null;

    constructor(private readonly view: EditorView) {}

    update(update: ViewUpdate): void {
      if (this.menu) {
        if (update.docChanged) this.from = update.changes.mapPos(this.from, -1);
        const query = this.query(update.state);
        if (query === null || (update.focusChanged && !this.view.hasFocus)) {
          this.close();
        } else if (update.docChanged) {
          const labels = update.state.facet(blockToolLabels);
          if (labels) this.menu.setItems(slashItems(labels, query));
        }
        return;
      }
      if (!update.docChanged || update.state.readOnly) return;
      if (!update.transactions.some((tr) => tr.isUserEvent("input.type"))) {
        return;
      }
      const { main } = update.state.selection;
      let typed = false;
      update.changes.iterChanges((_a, _b, _c, to, text) => {
        typed ||= to === main.head && text.toString().endsWith("/");
      });
      if (!typed || !main.empty) return;
      const line = update.state.doc.lineAt(main.head);
      const before = line.text.slice(0, main.head - line.from - 1);
      if (/\S$/.test(before) && !/^[ \t>]*>$/.test(before)) return;
      if (inCode(update.state, main.head)) return;
      this.open(main.head - 1);
    }

    destroy(): void {
      this.close();
    }

    private open(from: number): void {
      const labels = this.view.state.facet(blockToolLabels);
      if (!labels) return;
      this.from = from;
      this.menu = new BlockMenu(this.view, {
        label: labels.blocks.menu,
        items: slashItems(labels, ""),
        anchor: () => this.view.coordsAtPos(this.from),
        run: (id) =>
          insertBlock(
            this.view,
            this.from,
            this.view.state.selection.main.head,
            id as SlashId,
          ),
        onClose: () => (this.menu = null),
      });
    }

    private close(): void {
      this.menu?.close();
    }

    /** What is typed after the `/`; `null` once the caret left it. */
    private query(state: EditorState): string | null {
      const { main } = state.selection;
      const line = state.doc.lineAt(Math.min(this.from, state.doc.length));
      if (!main.empty || main.head <= this.from || main.head > line.to) {
        return null;
      }
      const text = state.sliceDoc(this.from, main.head);
      return /^\/\S*(?: \S+)*$/.test(text) && text.length < 24
        ? text.slice(1)
        : null;
    }
  },
);

export const slashBlocks: Extension = [lineHints, slashMenu];
