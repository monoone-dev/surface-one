// The open row menu as a layer and its keys, shared by `sone-row-menu` and its Vue and
// React twins. It joins the stack of open layers (UI SDK's `bindLayer`) the menus, popovers
// and dialogs are in, and answers the keys of every other menu. Angular-free: the private
// core re-exports this file for the twins. Browser-only.
import { bindLayer } from "@ui-sdk/core";

import { createMenuKeys } from "./menu-keys";
import {
  closeOnEscape,
  isOverlayAbove,
  type OverlayKeyEvent,
} from "./overlay-layer";
import { rowMenuEnabledItems } from "./row-menu-panel";

export interface RowMenuLayerOptions {
  /** The `sone-row-menu` host: a press on it is not outside the menu. */
  readonly host: () => HTMLElement | null;
  readonly trigger: () => HTMLElement | null;
  /** The panel, on `<body>` while open. */
  readonly panel: () => HTMLElement | null;
  /** Closes the menu; moving focus is the layer's. */
  readonly close: () => void;
}

export interface RowMenuLayer {
  /** The panel is in the DOM: join the stack of layers. Safe to call again for the same panel. */
  attach(): void;
  /** Leaves the stack. Safe to call more than once. */
  detach(): void;
  /** Closes the menu; with `restoreFocus`, or focus in the panel, focus goes to the trigger. */
  close(restoreFocus: boolean): void;
  /** A key on the trigger of the open menu: Escape and Tab close it. `true` when handled. */
  triggerKeyDown(event: OverlayKeyEvent): boolean;
  /**
   * A key in the panel: Arrow keys, Home / End and typeahead move over the items, Enter /
   * Space activate, Escape and Tab close.
   */
  panelKeyDown(event: KeyboardEvent): void;
}

export function createRowMenuLayer(options: RowMenuLayerOptions): RowMenuLayer {
  let attached: HTMLElement | null = null;
  let leave: (() => void) | undefined;

  const isInside = (target: Node): boolean =>
    !!options.host()?.contains(target) ||
    (!!attached &&
      (attached.contains(target) || isOverlayAbove(attached, target)));

  const close = (restoreFocus: boolean): void => {
    const panel = options.panel();
    const focusWasInside = !!panel?.contains(panel.ownerDocument.activeElement);
    options.close();
    if (restoreFocus || focusWasInside) options.trigger()?.focus();
  };

  const detach = (): void => {
    leave?.();
    leave = undefined;
    attached = null;
  };

  return {
    attach() {
      const panel = options.panel();
      if (!panel || panel === attached) return;
      detach();
      attached = panel;
      const doc = panel.ownerDocument;
      leave = bindLayer(panel, {
        contains: isInside,
        onDismiss: (reason) => {
          if (reason === "outside-press") {
            close(false);
            return;
          }
          const active = doc.activeElement;
          close(!active || active === doc.body || isInside(active));
        },
      });
    },
    detach,
    close,
    triggerKeyDown(event) {
      if (closeOnEscape(event, close)) return true;
      if (event.key !== "Tab") return false;
      // Focus moves on from the trigger: the menu does not stay open behind it.
      options.close();
      return true;
    },
    panelKeyDown: createMenuKeys({
      items: () => rowMenuEnabledItems(options.panel()),
      close,
    }),
  };
}
