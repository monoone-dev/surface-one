import type { EditorView } from "@codemirror/view";

// The list the live editor opens at the caret (`/`) or at a block's handle. The focus stays in
// the text: the arrows, Enter and Escape are read there, and the list is named from it.

export interface BlockMenuItem {
  readonly id: string;
  readonly label: string;
  /** A path in a 16 × 16 box, like the toolbar's. */
  readonly icon: string;
  readonly danger?: boolean;
  readonly disabled?: boolean;
}

export interface BlockMenuOptions {
  readonly label: string;
  readonly anchor: () => MenuRect | null;
  readonly items: readonly BlockMenuItem[];
  readonly run: (id: string) => void;
  readonly onClose?: () => void;
}

interface MenuRect {
  readonly left: number;
  readonly top: number;
  readonly bottom: number;
}

const GAP = 6;
const EDGE = 8;
const MAX_HEIGHT = 340;
const openMenus = new WeakMap<EditorView, BlockMenu>();
let nextId = 0;

export function strokeIcon(path: string): SVGSVGElement {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.5");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  const el = document.createElementNS(ns, "path");
  el.setAttribute("d", path);
  svg.append(el);
  return svg;
}

export class BlockMenu {
  private readonly id = `sone-md-blocks-${++nextId}`;
  private readonly panel = document.createElement("div");
  private items: readonly BlockMenuItem[] = [];
  private active = 0;
  private closed = false;

  constructor(
    private readonly view: EditorView,
    private readonly options: BlockMenuOptions,
  ) {
    openMenus.get(view)?.close();
    openMenus.set(view, this);
    const { panel } = this;
    panel.id = this.id;
    panel.className = "menu markdown-editor-blocks";
    panel.setAttribute("role", "listbox");
    panel.setAttribute("aria-label", options.label);
    // The top layer: no ancestor clips it, and it keeps the editor's own theme.
    panel.setAttribute("popover", "manual");
    panel.addEventListener("mousedown", (event) => event.preventDefault());
    panel.addEventListener("click", (event) => {
      const at = this.indexOf(event.target);
      if (at >= 0) this.choose(at);
    });
    panel.addEventListener("pointermove", (event) => {
      const at = this.indexOf(event.target);
      if (at >= 0 && at !== this.active) this.activate(at, false);
    });
    view.dom.append(panel);
    panel.showPopover?.();
    view.contentDOM.setAttribute("aria-controls", this.id);
    view.contentDOM.setAttribute("aria-haspopup", "listbox");
    window.addEventListener("scroll", this.place, true);
    window.addEventListener("resize", this.place);
    document.addEventListener("pointerdown", this.onOutside, true);
    this.setItems(options.items);
  }

  setItems(items: readonly BlockMenuItem[]): void {
    this.items = items;
    this.panel.replaceChildren(
      ...items.map((item, i) => {
        const el = document.createElement("div");
        el.id = `${this.id}-${i}`;
        el.className = "menu-item";
        el.setAttribute("role", "option");
        if (item.danger) el.dataset["variant"] = "destructive";
        if (item.disabled) el.setAttribute("aria-disabled", "true");
        el.append(strokeIcon(item.icon), item.label);
        return el;
      }),
    );
    // Nothing matches: out of the way, but back when the text matches again.
    this.panel.hidden = items.length === 0;
    this.activate(
      Math.max(
        0,
        items.findIndex((item) => !item.disabled),
      ),
      true,
    );
    this.view.requestMeasure({ key: this, read: this.place });
  }

  /** Whether the menu took the key. */
  key(event: KeyboardEvent): boolean {
    if (event.isComposing || !this.items.length) return false;
    if (event.metaKey || event.ctrlKey || event.altKey) return false;
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp":
        this.step(event.key === "ArrowDown" ? 1 : -1);
        return true;
      case "Enter":
      case "Tab":
        if (event.shiftKey) return false;
        this.choose(this.active);
        return true;
      case "Escape":
        this.close();
        return true;
      default:
        return false;
    }
  }

  close(): void {
    if (this.closed) return;
    this.closed = true;
    if (openMenus.get(this.view) === this) openMenus.delete(this.view);
    window.removeEventListener("scroll", this.place, true);
    window.removeEventListener("resize", this.place);
    document.removeEventListener("pointerdown", this.onOutside, true);
    for (const name of [
      "aria-controls",
      "aria-haspopup",
      "aria-activedescendant",
    ]) {
      this.view.contentDOM.removeAttribute(name);
    }
    this.panel.remove();
    this.options.onClose?.();
  }

  private readonly onOutside = (event: Event): void => {
    if (!this.panel.contains(event.target as Node)) this.close();
  };

  private indexOf(target: EventTarget | null): number {
    const el = (target as Element | null)?.closest?.("[role=option]");
    return el ? [...this.panel.children].indexOf(el) : -1;
  }

  private step(by: 1 | -1): void {
    const count = this.items.length;
    let at = this.active;
    for (let i = 0; i < count; i++) {
      at = (at + by + count) % count;
      if (!this.items[at].disabled) break;
    }
    this.activate(at, true);
  }

  private activate(at: number, scroll: boolean): void {
    this.active = at;
    [...this.panel.children].forEach((el, i) =>
      el.setAttribute("aria-selected", String(i === at)),
    );
    const el = this.panel.children[at] as HTMLElement | undefined;
    if (!el) {
      this.view.contentDOM.removeAttribute("aria-activedescendant");
      return;
    }
    this.view.contentDOM.setAttribute("aria-activedescendant", el.id);
    if (scroll) {
      const { panel } = this;
      const bottom = el.offsetTop + el.offsetHeight;
      if (el.offsetTop < panel.scrollTop) panel.scrollTop = el.offsetTop;
      else if (bottom > panel.scrollTop + panel.clientHeight) {
        panel.scrollTop = bottom - panel.clientHeight;
      }
    }
  }

  private choose(at: number): void {
    const item = this.items[at];
    if (!item || item.disabled) return;
    this.close();
    this.options.run(item.id);
  }

  private readonly place = (): void => {
    const rect = this.closed ? null : this.options.anchor();
    if (!rect) return;
    const { style } = this.panel;
    const below = window.innerHeight - rect.bottom - GAP - EDGE;
    const above = rect.top - GAP - EDGE;
    const height = Math.min(this.panel.scrollHeight, MAX_HEIGHT);
    const up = below < height && above > below;
    const left = Math.min(
      rect.left,
      window.innerWidth - this.panel.offsetWidth - EDGE,
    );
    style.maxHeight = `${Math.min(MAX_HEIGHT, Math.max(up ? above : below, 0))}px`;
    style.left = `${Math.max(EDGE, left)}px`;
    style.top = up ? "auto" : `${rect.bottom + GAP}px`;
    style.bottom = up ? `${window.innerHeight - rect.top + GAP}px` : "auto";
  };
}

/** Gives the key to the menu open over `view`, before the editor or the app reads it. */
export function blockMenuKey(view: EditorView, event: KeyboardEvent): boolean {
  if (!openMenus.get(view)?.key(event)) return false;
  event.preventDefault();
  event.stopPropagation();
  return true;
}
