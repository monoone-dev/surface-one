// The menu behaviour outside Angular: the menu-button trigger (the twin of
// `soneMenuTrigger` in packages/angular/menu/overlay-trigger.ts), the submenu
// placement and the checked-item attributes. Browser-only unless noted.
import type { FloatingAlign, FloatingRect, FloatingSide } from "./angular";
import {
  MENU_ITEM_SELECTOR,
  createMenuKeys,
  enabledMenuItems,
  menuClosesOnClick,
} from "../../angular/core/menu-keys";
import { focusPanelItself } from "../../angular/core/overlay-layer";
import {
  createOverlayLayer,
  overlayPanelId,
  popoverTriggerKeyDown,
  type OverlayKeyEvent,
} from "./overlay";

export { listenForReposition } from "../../angular/core/overlay-dom";

/** `aria-checked` and `data-state` of a checkbox / radio / switch item. Server-safe. */
export const menuCheckedAttrs = (on: boolean | undefined) => ({
  "aria-checked": on ? "true" : "false",
  "data-state": on ? "checked" : "unchecked",
});

const SUB_GAP_PX = 4;
const SUB_MARGIN_PX = 8;

/**
 * Places a submenu (`position: fixed`) beside its sub trigger: to the right of the
 * parent menu, else to its left, its height capped to the viewport.
 */
export function placeSubmenu(node: HTMLElement, anchor: HTMLElement): void {
  const rect = anchor.getBoundingClientRect();
  const parent = anchor.closest<HTMLElement>('[data-slot="menu"]');
  const edge = parent?.getBoundingClientRect() ?? rect;
  const width = node.offsetWidth;
  const right = edge.right + SUB_GAP_PX;
  const left =
    right + width <= window.innerWidth - SUB_MARGIN_PX
      ? right
      : Math.max(SUB_MARGIN_PX, edge.left - width - SUB_GAP_PX);
  const maxHeight = window.innerHeight - 2 * SUB_MARGIN_PX;
  if (node.offsetHeight > maxHeight) {
    node.style.maxHeight = `${Math.floor(maxHeight)}px`;
  }
  const height = Math.min(node.offsetHeight, maxHeight);
  const top = Math.max(
    SUB_MARGIN_PX,
    Math.min(rect.top, window.innerHeight - SUB_MARGIN_PX - height),
  );
  node.style.left = `${Math.round(left)}px`;
  node.style.top = `${Math.round(top)}px`;
  node.dataset["placed"] = "";
}

export interface MenuTriggerOptions {
  /** The trigger element (the menu button). */
  readonly trigger: () => HTMLElement | null;
  /** The `.overlay-positioner` the framework renders on `<body>` while open. */
  readonly positioner: () => HTMLElement | null;
  readonly isOpen: () => boolean;
  /** Opens or closes: the framework re-renders (and calls `attached` / `detached`). */
  readonly setOpen: (open: boolean) => void;
  readonly side: () => FloatingSide;
  readonly align: () => FloatingAlign;
  readonly offset: () => number;
  readonly keepOpenOnOutsideClick: () => boolean;
  /** The id of the panel (`aria-controls`), or `null` once it is gone. */
  readonly controls?: (id: string | null) => void;
  /** What the menu is placed against instead of the trigger's box (a context menu's pointer). */
  readonly anchorRect?: () => FloatingRect | null;
  /**
   * A key in the open menu, before its own handling; return `true` when it was handled
   * (a menubar moves to the next menu on ArrowLeft / ArrowRight).
   */
  readonly panelKeyDown?: (event: KeyboardEvent) => boolean;
}

/** The fields of a DOM or React keyboard event the trigger reads. */
export type MenuTriggerKeyEvent = OverlayKeyEvent;

export interface MenuTrigger {
  /** The trigger's click: toggles; a keyboard click (`detail` 0) focuses the first item. */
  triggerClick(event: { readonly detail: number }): void;
  /** Enter / Space / ArrowDown open on the first item, ArrowUp on the last; Escape closes. */
  triggerKeyDown(event: MenuTriggerKeyEvent): void;
  /** The positioner is in the DOM: place it, listen, move focus in. */
  attached(): void;
  /** The positioner is (about to be) removed. Safe to call more than once. */
  detached(): void;
  /** Closes the menu; with `restoreFocus` (or focus inside it), focus goes back to the trigger. */
  close(restoreFocus?: boolean): void;
  /** Re-measures and re-places the open panel. */
  reposition(): void;
  /** Opens the menu, then focuses its first or last item (or the menu itself for `null`). */
  open(focus?: "first" | "last" | null): void;
  /** Focuses the first or last item of the open menu. */
  focusItem(which: "first" | "last"): void;
}

/**
 * A menu button (WAI-ARIA menu button pattern, spartan/ui `brnMenuTrigger`): the menu
 * floats next to the trigger (`computeFloatingPosition`, re-placed on scroll and
 * resize), Arrow keys / Home / End / typeahead move over its items, Enter / Space
 * activate, and it closes on activation, Escape, Tab or a click outside. Its items
 * leave the Tab order while it is open.
 */
export function createMenuTrigger(options: MenuTriggerOptions): MenuTrigger {
  let focusOnOpen: "first" | "last" | null = null;
  let cleanups: (() => void)[] = [];
  let savedTabindex = new Map<HTMLElement, string | null>();
  // The click that activated an item; the menu closes once it reaches the document.
  let closingClick: Event | null = null;

  const layer = createOverlayLayer({
    anchor: options.trigger,
    anchorRect: options.anchorRect,
    side: options.side,
    align: options.align,
    offset: options.offset,
    keepOpenOnOutsideClick: options.keepOpenOnOutsideClick,
    close: (restoreFocus) => close(restoreFocus),
  });

  /** The enabled items; every item leaves the Tab order (arrow keys move focus there). */
  const items = (): HTMLElement[] => {
    const positioner = layer.element();
    for (const item of positioner?.querySelectorAll<HTMLElement>(
      MENU_ITEM_SELECTOR,
    ) ?? []) {
      if (savedTabindex.has(item)) continue;
      savedTabindex.set(item, item.getAttribute("tabindex"));
      item.setAttribute("tabindex", "-1");
    }
    return enabledMenuItems(positioner);
  };

  const focusItem = (which: "first" | "last"): void => {
    const list = items();
    list[which === "first" ? 0 : list.length - 1]?.focus();
  };

  const detached = (): void => {
    if (!layer.element()) return;
    for (const fn of cleanups.splice(0)) fn();
    layer.detach();
    for (const [item, saved] of savedTabindex) {
      if (saved === null) item.removeAttribute("tabindex");
      else item.setAttribute("tabindex", saved);
    }
    savedTabindex = new Map();
    closingClick = null;
    options.controls?.(null);
  };

  const close = (restoreFocus = false): void => {
    const positioner = layer.element();
    const focusWasInside = !!positioner?.contains(
      positioner.ownerDocument.activeElement,
    );
    detached();
    options.setOpen(false);
    if (restoreFocus || focusWasInside) options.trigger()?.focus();
  };

  const menuKeys = createMenuKeys({ items, close });
  const onPanelKeydown = (event: KeyboardEvent): void => {
    if (!options.panelKeyDown?.(event)) menuKeys(event);
  };

  const onPanelClick = (event: MouseEvent): void => {
    // Closing here would run before a framework that delegates events (React
    // listens on the root and portal containers): a real click commits the close
    // between listeners, so the item's own handler never ran. The document is
    // reached last; an item that stops the click keeps the menu open.
    if (menuClosesOnClick(layer.element(), event.target)) closingClick = event;
  };

  const onDocumentClick = (event: MouseEvent): void => {
    if (event !== closingClick) return;
    closingClick = null;
    close(true);
  };

  const focusPanel = (): void => {
    const focus = focusOnOpen;
    focusOnOpen = null;
    const panel = layer.element()?.firstElementChild;
    if (focus) focusItem(focus);
    else if (panel instanceof HTMLElement) focusPanelItself(panel);
  };

  return {
    triggerClick(event) {
      if (options.isOpen()) {
        close(false);
        return;
      }
      focusOnOpen = event.detail === 0 ? "first" : null;
      options.setOpen(true);
    },
    triggerKeyDown(event) {
      const key = event.key;
      if (["Enter", " ", "ArrowDown", "ArrowUp"].includes(key)) {
        event.preventDefault();
        const target = key === "ArrowUp" ? "last" : "first";
        if (options.isOpen()) {
          focusItem(target);
        } else {
          focusOnOpen = target;
          options.setOpen(true);
        }
        return;
      }
      if (!options.isOpen()) return;
      popoverTriggerKeyDown(event, layer.element(), close);
    },
    attached() {
      const positioner = options.positioner();
      if (!positioner || !options.isOpen()) return;
      if (layer.element() === positioner) {
        layer.place();
        return;
      }
      detached();
      const panel = positioner.firstElementChild;
      if (panel instanceof HTMLElement) {
        if (!panel.id) panel.id = overlayPanelId();
        options.controls?.(panel.id);
      }
      const doc = positioner.ownerDocument;
      positioner.addEventListener("keydown", onPanelKeydown);
      positioner.addEventListener("click", onPanelClick);
      doc.addEventListener("click", onDocumentClick);
      cleanups = [
        () => positioner.removeEventListener("keydown", onPanelKeydown),
        () => positioner.removeEventListener("click", onPanelClick),
        () => doc.removeEventListener("click", onDocumentClick),
      ];
      layer.attach(positioner);
      items();
      focusPanel();
    },
    detached,
    close,
    reposition: layer.place,
    open(focus = null) {
      if (options.isOpen()) {
        if (focus) focusItem(focus);
        return;
      }
      focusOnOpen = focus;
      options.setOpen(true);
    },
    focusItem,
  };
}
