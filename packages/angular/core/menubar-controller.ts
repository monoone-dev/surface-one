// The WAI-ARIA menubar, with no framework in it: the Angular `soneMenubar`, the Vue and
// React `SoneMenubar` (through @surface-one/core) share it. Each top-level trigger is a
// menu trigger of the menu family; this moves between them, on UI SDK's roving focus.
import { isRTL } from "@ui-sdk/core";

import { createRovingGroup, isRovingDisabled } from "./roving-group";

/** One top-level menu of a menubar, as its trigger sees it. */
export interface MenubarMenu {
  /** The trigger (`role="menuitem"`). */
  readonly element: HTMLElement;
  isOpen(): boolean;
  /** Opens its menu, focusing the first / last item (or the menu for `null`). */
  open(focus: "first" | "last" | null): void;
  /** Closes its menu without moving focus. */
  close(): void;
}

/** The fields of a key event the menubar reads. */
export interface MenubarKeyEvent {
  readonly key: string;
  readonly altKey?: boolean;
  readonly ctrlKey?: boolean;
  readonly metaKey?: boolean;
  preventDefault(): void;
}

export interface Menubar {
  /** Adds a menu; returns the function that removes it. */
  register(menu: MenubarMenu): () => void;
  /** Puts the one Tab stop on the active trigger (the first, until one is focused). */
  sync(): void;
  /** A trigger got focus: it becomes the Tab stop. */
  focused(menu: MenubarMenu): void;
  /** A key on a trigger: ArrowLeft / ArrowRight / Home / End move along the bar. `true` when handled. */
  triggerKeyDown(menu: MenubarMenu, event: MenubarKeyEvent): boolean;
  /**
   * A key in an open menu: ArrowLeft / ArrowRight close it and open the neighbour's, on
   * that side of the screen in right-to-left layouts too (unless the focused item opens or sits in a submenu). `true` when handled.
   */
  panelKeyDown(
    menu: MenubarMenu,
    event: MenubarKeyEvent,
    focused: Element | null,
  ): boolean;
  /** The pointer entered a trigger: while another menu is open, this one takes over. */
  pointerEnter(menu: MenubarMenu): void;
}

/**
 * A menubar (WAI-ARIA menubar pattern, spartan/ui Menubar): one Tab stop on the bar
 * (roving tabindex), ArrowLeft / ArrowRight (wrapping), Home and End between the
 * triggers, ArrowLeft / ArrowRight inside an open menu move to the neighbouring menu
 * and open it, and once one menu is open hovering another trigger switches to it.
 * Keys pressed with Alt, Ctrl or Cmd are left to the browser.
 */
export function createMenubar(): Menubar {
  const menus: MenubarMenu[] = [];
  const triggers = createRovingGroup("horizontal");
  const menuOf = (element: HTMLElement | undefined | null) =>
    menus.find((m) => m.element === element);

  return {
    register(menu) {
      menus.push(menu);
      const leave = triggers.add(menu.element);
      return () => {
        const i = menus.indexOf(menu);
        if (i >= 0) menus.splice(i, 1);
        leave();
      };
    },
    sync: triggers.sync,
    focused: (menu) => triggers.remember(menu.element),
    triggerKeyDown(menu, event) {
      const open = menus.filter((m) => m.isOpen());
      const target = triggers.keyDown(event, menu.element);
      if (!target) return false;
      // Home and End only move; an arrow keeps a menu open on the way.
      const jump = event.key === "Home" || event.key === "End";
      if (target === menu.element && !jump) return true;
      for (const m of open) m.close();
      if (open.length && !jump) menuOf(target)?.open("first");
      return true;
    },
    panelKeyDown(menu, event, focused) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return false;
      if (event.altKey || event.ctrlKey || event.metaKey) return false;
      const item = focused instanceof Element ? focused : null;
      // A submenu's own keys win: its trigger opens it, its items close it.
      if (
        event.key === "ArrowRight" &&
        item?.getAttribute("aria-haspopup") === "menu"
      )
        return false;
      if (
        event.key === "ArrowLeft" &&
        item?.closest('[data-slot="menu-sub-content"]')
      )
        return false;
      event.preventDefault();
      const list = triggers.elements();
      const forward = (event.key === "ArrowRight") !== isRTL(menu.element);
      const at = list.indexOf(menu.element) + (forward ? 1 : -1);
      const next = menuOf(list[(at + list.length) % list.length]);
      if (!next || next === menu) return true;
      menu.close();
      triggers.focus(next.element);
      next.open("first");
      return true;
    },
    pointerEnter(menu) {
      const open = menus.find((m) => m !== menu && m.isOpen());
      if (!open || menu.isOpen() || isRovingDisabled(menu.element)) return;
      open.close();
      triggers.focus(menu.element);
      menu.open(null);
    },
  };
}
