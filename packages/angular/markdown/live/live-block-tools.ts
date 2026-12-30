import type { Extension } from "@codemirror/state";
import { EditorSelection, Prec } from "@codemirror/state";
import {
  EditorView,
  ViewPlugin,
  type ViewUpdate,
  keymap,
} from "@codemirror/view";
import { isolateHistory } from "@codemirror/commands";

import { diffReplacement } from "../markdown-commands";
import { MARKDOWN_ICON } from "../markdown-editor-core";
import { BlockMenu, type BlockMenuItem, strokeIcon } from "./live-block-menu";
import { blockPrefix } from "./live-blocks";
import {
  type BlockTarget,
  type LiveBlock,
  blockAtLine,
  liveBlocks,
  moveBlock,
  neighbourTarget,
} from "./live-move";
import {
  type BlockToolLabels,
  blockToolLabels,
  slashBlocks,
} from "./live-slash";

// The `+` and the handle beside the block under the pointer. The handle drags the block, and a
// click on it lists what else it can do, so nothing needs a drag; the keyboard has Alt+arrows.

/** Under this width the text needs the room more than the tools do. */
const MIN_WIDTH = 420;
const DRAG_START = 4;
const SCROLL_EDGE = 48;
const SCROLL_STEP = 14;
const LIST_STEP = 24;

const depthOf = (block: LiveBlock) => {
  let depth = 0;
  for (let b = block.parent; b; b = b.parent) depth++;
  return depth;
};
const rootOf = (block: LiveBlock) => {
  let root = block;
  while (root.parent) root = root.parent;
  return root;
};

function applyMove(
  view: EditorView,
  block: LiveBlock,
  target: BlockTarget,
  scroll: boolean,
): boolean {
  const moved = moveBlock(view.state, block, target);
  if (!moved) return false;
  const { main } = view.state.selection;
  const { start, end, text } = diffReplacement(
    view.state.doc.toString(),
    moved.value,
  );
  view.dispatch({
    changes: { from: start, to: end, insert: text },
    selection: EditorSelection.single(
      moved.map(main.anchor),
      moved.map(main.head),
    ),
    scrollIntoView: scroll,
    userEvent: "move",
    annotations: isolateHistory.of("full"),
  });
  return true;
}

function step(view: EditorView, direction: 1 | -1): boolean {
  const { state } = view;
  if (state.readOnly) return false;
  const line = state.doc.lineAt(state.selection.main.head);
  const block = blockAtLine(state, line.number);
  const target = block && neighbourTarget(state, block, direction);
  if (block && target) applyMove(view, block, target, true);
  // At the edge too: moving a bare line would tear a table or a code block apart.
  return true;
}

function button(className: string, icon: string): HTMLButtonElement {
  const el = document.createElement("button");
  el.type = "button";
  // Found with the pointer; the keyboard has `/` and Alt+arrows.
  el.tabIndex = -1;
  el.className = className;
  el.append(strokeIcon(icon));
  return el;
}

function scrollRegion(el: HTMLElement): HTMLElement | null {
  for (let node = el.parentElement; node; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node);
    if (
      (overflowY === "auto" || overflowY === "scroll") &&
      node.scrollHeight > node.clientHeight
    ) {
      return node;
    }
  }
  return null;
}

interface Drag {
  readonly block: LiveBlock;
  readonly pointer: number;
  readonly startX: number;
  readonly startY: number;
  readonly region: HTMLElement | null;
  x: number;
  y: number;
  moving: boolean;
  target: BlockTarget | null;
  frame: number;
}

class BlockTools {
  private readonly tools = document.createElement("div");
  private readonly add = button("markdown-editor-block-add", MARKDOWN_ICON.add);
  private readonly grip = button(
    "markdown-editor-block-handle",
    MARKDOWN_ICON.handle,
  );
  private readonly shade = document.createElement("div");
  private readonly mark = document.createElement("div");
  private readonly ghost = document.createElement("div");
  /** The first line of the block (or the blank line) the tools stand beside. */
  private line = 0;
  private drag: Drag | null = null;
  private menu: BlockMenu | null = null;

  constructor(private readonly view: EditorView) {
    this.tools.className = "markdown-editor-block-tools";
    this.shade.className = "markdown-editor-block-shade";
    this.mark.className = "markdown-editor-block-drop";
    this.ghost.className = "markdown-editor-block-ghost";
    this.ghost.setAttribute("popover", "manual");
    this.tools.append(this.add, this.grip);
    for (const el of [this.shade, this.mark, this.ghost]) {
      el.setAttribute("aria-hidden", "true");
    }
    for (const el of [this.tools, this.shade, this.mark, this.ghost]) {
      el.hidden = true;
    }
    this.name();
    view.dom.append(this.shade, this.mark, this.tools, this.ghost);
    view.dom.addEventListener("pointermove", this.onHover);
    view.dom.addEventListener("pointerleave", this.onLeave);
    this.add.addEventListener("mousedown", (event) => event.preventDefault());
    this.add.addEventListener("click", () => this.insertBelow());
    this.grip.addEventListener("mousedown", (event) => event.preventDefault());
    this.grip.addEventListener("pointerdown", this.onGrip);
    this.grip.addEventListener("click", (event) => {
      // A press from the keyboard or an assistive tool: no pointer came before it.
      if (event.detail === 0 && !this.menu) this.openMenu();
    });
    this.measureWidth();
  }

  update(update: ViewUpdate): void {
    if (update.geometryChanged) this.measureWidth();
    if (update.startState.facet(blockToolLabels) !== this.labels) this.name();
    if (!update.docChanged) return;
    this.menu?.close();
    this.cancelDrag();
    this.hide();
  }

  destroy(): void {
    this.menu?.close();
    this.cancelDrag();
    this.view.dom.removeEventListener("pointermove", this.onHover);
    this.view.dom.removeEventListener("pointerleave", this.onLeave);
    delete this.view.dom.dataset["blockTools"];
    for (const el of [this.tools, this.shade, this.mark, this.ghost]) {
      el.remove();
    }
  }

  private get labels(): BlockToolLabels | null {
    return this.view.state.facet(blockToolLabels);
  }

  private name(): void {
    const { labels } = this;
    if (!labels) return;
    for (const [el, label] of [
      [this.add, labels.blocks.add],
      [this.grip, labels.blocks.handle],
    ] as const) {
      el.setAttribute("aria-label", label);
      el.title = label;
    }
  }

  private measureWidth(): void {
    this.view.requestMeasure({
      key: "block-tools-width",
      read: (view) => view.dom.clientWidth >= MIN_WIDTH,
      write: (wide, view) => {
        if (wide) view.dom.dataset["blockTools"] = "";
        else delete view.dom.dataset["blockTools"];
      },
    });
  }

  private hide(): void {
    this.tools.hidden = true;
    this.line = 0;
  }

  private lineAtHeight(y: number): number {
    const { view } = this;
    const at = view.lineBlockAtHeight(y - view.documentTop);
    return view.state.doc.lineAt(at.from).number;
  }

  private readonly onHover = (event: PointerEvent): void => {
    if (event.pointerType !== "mouse" || this.drag || this.menu) return;
    if (event.buttons || this.tools.contains(event.target as Node)) return;
    if (this.view.dom.dataset["blockTools"] === undefined) return;
    const number = this.lineAtHeight(event.clientY);
    const line = blockAtLine(this.view.state, number)?.first ?? number;
    if (line === this.line && !this.tools.hidden) return;
    this.line = line;
    this.place();
  };

  private readonly onLeave = (): void => {
    if (!this.drag && !this.menu) this.hide();
  };

  private get block(): LiveBlock | null {
    return this.line ? blockAtLine(this.view.state, this.line) : null;
  }

  private place(): void {
    const { view } = this;
    const { block } = this;
    const line = view.state.doc.line(this.line);
    const row = view.lineBlockAt(line.from);
    const text = blockPrefix(view.state, line.from)?.to ?? line.from;
    const at = view.coordsAtPos(Math.min(text, line.to), 1);
    const base = view.dom.getBoundingClientRect().top;
    const rowTop = view.documentTop + row.top;
    // Beside the first line of the text; a table or an image is one tall row.
    const drawn = !!at && block?.kind !== "table" && at.bottom - at.top < 80;
    const middle = drawn
      ? (at.top + at.bottom) / 2
      : rowTop + Math.min(row.height / 2, 24);
    this.grip.hidden = !block;
    this.tools.hidden = false;
    this.tools.style.top = `${middle - base}px`;
  }

  private cover(block: LiveBlock): void {
    const { view } = this;
    const { doc } = view.state;
    const base = view.dom.getBoundingClientRect().top - view.documentTop;
    const top = view.lineBlockAt(doc.line(block.first).from).top;
    const { bottom } = view.lineBlockAt(doc.line(block.last).from);
    this.shade.style.top = `${top - base}px`;
    this.shade.style.height = `${bottom - top}px`;
    this.shade.hidden = false;
  }

  private insertBelow(): void {
    const { view, block } = this;
    const { doc } = view.state;
    if (!this.line) return;
    let from = doc.line(block?.last ?? this.line).to;
    let insert = "/";
    if (block) {
      const next = block.last < doc.lines ? doc.line(block.last + 1) : null;
      const tight = !!next?.text.trim();
      const item =
        /^([ \t]*)([-*+][ \t]+(?:\[[ xX]\][ \t]+)?|(\d+)([.)])[ \t]+)/.exec(
          doc.line(block.first).text,
        );
      if (block.kind === "list" && item) {
        const mark = item[3]
          ? `${Number(item[3]) + 1}${item[4]} `
          : item[2].replace(/\[[xX]\]/, "[ ]");
        insert = `\n${item[1]}${mark}/`;
      } else {
        insert = `${tight ? "\n" : "\n\n"}/`;
      }
    } else {
      from = doc.line(this.line).to;
    }
    view.focus();
    view.dispatch({
      changes: { from, insert },
      selection: { anchor: from + insert.length },
      scrollIntoView: true,
      userEvent: "input.type",
    });
  }

  private openMenu(): void {
    const { view, block, labels } = this;
    if (!block || !labels) return;
    const { blocks } = labels;
    const up = neighbourTarget(view.state, block, -1);
    const down = neighbourTarget(view.state, block, 1);
    const items: BlockMenuItem[] = [
      {
        id: "moveUp",
        label: blocks.moveUp,
        icon: MARKDOWN_ICON.moveUp,
        disabled: !up,
      },
      {
        id: "moveDown",
        label: blocks.moveDown,
        icon: MARKDOWN_ICON.moveDown,
        disabled: !down,
      },
      {
        id: "duplicate",
        label: blocks.duplicate,
        icon: MARKDOWN_ICON.duplicate,
      },
      {
        id: "remove",
        label: blocks.remove,
        icon: MARKDOWN_ICON.remove,
        danger: true,
      },
    ];
    view.focus();
    this.cover(block);
    this.menu = new BlockMenu(view, {
      label: blocks.actions,
      items,
      anchor: () => this.grip.getBoundingClientRect(),
      onClose: () => {
        this.menu = null;
        this.shade.hidden = true;
        this.hide();
      },
      run: (id) => {
        if (id === "moveUp" && up) applyMove(view, block, up, false);
        else if (id === "moveDown" && down) applyMove(view, block, down, false);
        else if (id === "duplicate") this.duplicate(block);
        else if (id === "remove") this.remove(block);
      },
    });
  }

  private duplicate(block: LiveBlock): void {
    const { view } = this;
    const { doc } = view.state;
    const from = doc.line(block.first).from;
    const { to } = doc.line(block.last);
    const next = block.last < doc.lines ? doc.line(block.last + 1) : null;
    const tight =
      block.kind === "list" ||
      ((block.kind === "text" || block.kind === "heading") &&
        !!next?.text.trim());
    view.dispatch({
      changes: {
        from: to,
        insert: (tight ? "\n" : "\n\n") + doc.sliceString(from, to),
      },
      userEvent: "input.format",
    });
  }

  private remove(block: LiveBlock): void {
    const { view } = this;
    const { doc } = view.state;
    let { from } = doc.line(block.first);
    let last = block.last;
    // With the blank lines under it, so the ones above keep the two sides apart.
    while (last < doc.lines && !doc.line(last + 1).text.trim()) last++;
    const above = block.first > 1 ? doc.line(block.first - 1) : null;
    const list = block.kind === "list" && above?.text.trim();
    let { to } = doc.line(list ? block.last : last);
    if (to < doc.length) to++;
    else if (from > 0) from--;
    view.dispatch({
      changes: { from, to },
      selection: { anchor: from },
      userEvent: "delete",
    });
  }

  // ---- dragging ------------------------------------------------------------------------------

  private readonly onGrip = (event: PointerEvent): void => {
    const { block } = this;
    if (event.button !== 0 || !block || this.drag) return;
    this.menu?.close();
    this.drag = {
      block,
      pointer: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      region: scrollRegion(this.view.dom),
      x: event.clientX,
      y: event.clientY,
      moving: false,
      target: null,
      frame: 0,
    };
    this.grip.setPointerCapture(event.pointerId);
    this.grip.addEventListener("pointermove", this.onDrag);
    this.grip.addEventListener("pointerup", this.onDrop);
    this.grip.addEventListener("pointercancel", this.cancelDrag);
    this.grip.addEventListener("lostpointercapture", this.cancelDrag);
    window.addEventListener("keydown", this.onDragKey, true);
  };

  private readonly onDrag = (event: PointerEvent): void => {
    const { drag, view } = this;
    if (!drag || event.pointerId !== drag.pointer) return;
    drag.x = event.clientX;
    drag.y = event.clientY;
    if (!drag.moving) {
      const far = Math.hypot(drag.x - drag.startX, drag.y - drag.startY);
      if (far < DRAG_START) return;
      drag.moving = true;
      view.dom.dataset["blockDragging"] = "";
      this.cover(drag.block);
      const line = view.state.doc.line(drag.block.first);
      const text = blockPrefix(view.state, line.from)?.to ?? line.from;
      this.ghost.textContent = view.state.sliceDoc(text, line.to).slice(0, 80);
      this.ghost.hidden = !this.ghost.textContent;
      if (!this.ghost.hidden) this.ghost.showPopover?.();
      drag.frame = requestAnimationFrame(this.autoScroll);
    }
    this.aim();
  };

  private readonly autoScroll = (): void => {
    const { drag } = this;
    if (!drag) return;
    const { region } = drag;
    const box = region?.getBoundingClientRect();
    const top = Math.max(box?.top ?? 0, 0) + SCROLL_EDGE;
    const bottom =
      Math.min(box?.bottom ?? Infinity, window.innerHeight) - SCROLL_EDGE;
    const over = drag.y < top ? drag.y - top : Math.max(0, drag.y - bottom);
    if (over) {
      const by = Math.max(-1, Math.min(1, over / SCROLL_EDGE)) * SCROLL_STEP;
      (region ?? document.scrollingElement)?.scrollBy({
        top: by,
        behavior: "instant",
      });
      this.aim();
    }
    drag.frame = requestAnimationFrame(this.autoScroll);
  };

  /** Finds where the block would land and draws the line there. */
  private aim(): void {
    const { drag, view } = this;
    if (!drag) return;
    this.ghost.style.left = `${drag.x + 12}px`;
    this.ghost.style.top = `${drag.y + 12}px`;
    const { doc } = view.state;
    const content = view.contentDOM.getBoundingClientRect();
    const padding = parseFloat(getComputedStyle(view.contentDOM).paddingLeft);
    const base = content.left + padding;
    const indent =
      view.contentDOM.querySelector(".cm-md-marker")?.getBoundingClientRect()
        .width || LIST_STEP;
    const left = (depth: number) => base + depth * indent;

    const blocks = liveBlocks(view.state);
    const number = this.lineAtHeight(drag.y);
    let over =
      blockAtLine(view.state, number) ??
      blocks.find((b) => b.first > number) ??
      blocks[blocks.length - 1];
    const list = drag.block.kind === "list";
    if (!list) over = rootOf(over);
    const rowOf = (n: number) => view.lineBlockAt(doc.line(n).from);
    const last = list ? over.own : over.last;
    const top = rowOf(over.first).top;
    const { bottom } = rowOf(last);
    const lower = drag.y - view.documentTop > (top + bottom) / 2;

    let y = lower ? bottom : top;
    let depth = depthOf(over);
    let line = over.first;
    let at = over.kind === "list" ? over.indent : 0;
    if (lower) {
      const child =
        list && over.kind === "list"
          ? blocks.find((b) => b.parent === over && b !== drag.block)
          : undefined;
      // Sideways, measured from where the drag began: deeper, or out a level.
      const x = left(depthOf(drag.block)) + drag.x - drag.startX;
      if (child) {
        line = child.first;
        at = child.indent;
        depth++;
      } else if (
        list &&
        over.kind === "list" &&
        over !== drag.block &&
        x > left(depth) + indent * 0.75
      ) {
        const mark = /^[ \t]*(?:[-*+]|\d+[.)])[ \t]+/.exec(
          doc.line(over.first).text,
        );
        line = over.last + 1;
        at = mark?.[0].length ?? over.indent + 2;
        depth++;
      } else {
        while (
          list &&
          over.parent &&
          over.last === over.parent.last &&
          x < left(depth) - indent * 0.25
        ) {
          over = over.parent;
          depth--;
          at = over.indent;
        }
        line = over.last + 1;
        y = rowOf(over.last).bottom;
      }
    }
    const inside = line > drag.block.first && line <= drag.block.last;
    drag.target = inside ? null : { line, indent: at };
    const box = view.dom.getBoundingClientRect();
    this.mark.hidden = inside;
    this.mark.style.top = `${y + view.documentTop - box.top}px`;
    this.mark.style.left = `${left(depth) - box.left}px`;
  }

  private readonly onDrop = (event: PointerEvent): void => {
    const { drag, view } = this;
    if (!drag || event.pointerId !== drag.pointer) return;
    this.cancelDrag();
    if (!drag.moving) {
      this.openMenu();
      return;
    }
    if (drag.target) applyMove(view, drag.block, drag.target, false);
    // So the next key, an undo above all, goes to the note.
    view.focus();
  };

  private readonly onDragKey = (event: KeyboardEvent): void => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    this.cancelDrag();
  };

  private readonly cancelDrag = (): void => {
    const { drag } = this;
    if (!drag) return;
    this.drag = null;
    cancelAnimationFrame(drag.frame);
    this.grip.removeEventListener("pointermove", this.onDrag);
    this.grip.removeEventListener("pointerup", this.onDrop);
    this.grip.removeEventListener("pointercancel", this.cancelDrag);
    this.grip.removeEventListener("lostpointercapture", this.cancelDrag);
    window.removeEventListener("keydown", this.onDragKey, true);
    delete this.view.dom.dataset["blockDragging"];
    this.shade.hidden = true;
    this.mark.hidden = true;
    this.ghost.hidden = true;
  };
}

const tools = ViewPlugin.fromClass(BlockTools);
const keys = Prec.high(
  keymap.of([
    { key: "Alt-ArrowUp", run: (view) => step(view, -1) },
    { key: "Alt-ArrowDown", run: (view) => step(view, 1) },
  ]),
);

/** Moving, adding and choosing blocks; `null` labels turn it all off. */
export function blockTools(labels: BlockToolLabels | null): Extension {
  return labels ? [blockToolLabels.of(labels), tools, slashBlocks, keys] : [];
}
