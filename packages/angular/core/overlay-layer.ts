// The floating layer of every popover, menu, hover card, context menu and combobox, in all
// three frameworks: its placement, its dismissal and the keys of a popover. The stack of
// open layers is UI SDK's (`bindLayer`), which the dialogs join too: Escape goes to the
// topmost layer, and a press closes only the layers it is outside of. Angular-free: the
// private core re-exports this file for the Vue and React twins. Browser-only.
import { bindLayer, bindPersistentLayer } from "@ui-sdk/core";

import {
  computeFloatingPosition,
  type FloatingAlign,
  type FloatingRect,
  type FloatingSide,
} from "./floating-position";
import { listenForReposition, tabbableElements } from "./overlay-dom";

/** The fields of a DOM or React keyboard event the layers read. */
export interface OverlayKeyEvent {
  readonly key: string;
  readonly shiftKey: boolean;
  preventDefault(): void;
  stopPropagation(): void;
}

export interface OverlayLayerOptions {
  /** The element the layer is placed next to; it counts as inside the layer. */
  readonly anchor: () => HTMLElement | null;
  /** The trigger, when it is not the anchor (a combobox's input in its control). */
  readonly trigger?: () => HTMLElement | null;
  /** What the layer is placed against instead of the anchor's box (a context menu's pointer). */
  readonly anchorRect?: () => FloatingRect | null;
  readonly side: () => FloatingSide;
  readonly align: () => FloatingAlign;
  readonly offset: () => number;
  /** Runs before each placement, e.g. to size the panel. */
  readonly beforePlace?: (positioner: HTMLElement) => void;
  readonly keepOpenOnOutsideClick?: () => boolean;
  /** Focus moving out of the layer leaves it open (a combobox: focus stays in its input). */
  readonly keepOpenOnFocusOut?: boolean;
  /** Escape, a press outside or focus leaving asks to close. */
  readonly close: (restoreFocus: boolean) => void;
}

export interface OverlayLayer {
  /** The attached `.overlay-positioner`, or `null` while closed. */
  readonly element: () => HTMLElement | null;
  /** The positioner is in the DOM: place it and join the stack of layers. */
  attach(positioner: HTMLElement): void;
  /** Leaves the stack and stops listening. Safe to call more than once. */
  detach(): void;
  /** Re-measures and re-places the open layer. */
  place(): void;
}

/** The toasters on the page: over every layer, and outside none. */
const persistent = new Set<Element>();

/**
 * Keeps a toaster out of the layers' way: a press or focus in it closes no popover, menu
 * or dialog. Returns the function that undoes it.
 */
export function bindToasterLayer(toaster: Element): () => void {
  persistent.add(toaster);
  const release = bindPersistentLayer(toaster);
  return () => {
    persistent.delete(toaster);
    release();
  };
}

const inToaster = (target: Node): boolean =>
  [...persistent].some((toaster) => toaster.contains(target));

/**
 * Puts a panel that opens in place (a navigation menu) in the stack of layers while it is
 * open: Escape closes it when it is the topmost, wherever the focus is (hover opened it),
 * and so does a press outside `host`. Returns the function that takes it out.
 */
export function bindInlineLayer(
  host: HTMLElement,
  close: () => void,
): () => void {
  return bindLayer(host, { onDismiss: close });
}

/** Is `target` in an overlay appended to `<body>` after `positioner` (opened above it)? */
export function isOverlayAbove(positioner: HTMLElement, target: Node): boolean {
  const body = positioner.ownerDocument.body;
  let top: Node = target;
  while (top.parentNode && top.parentNode !== body) top = top.parentNode;
  return (
    top.parentNode === body &&
    !positioner.contains(top) &&
    !!(
      positioner.compareDocumentPosition(top) & Node.DOCUMENT_POSITION_FOLLOWING
    )
  );
}

export function createOverlayLayer(options: OverlayLayerOptions): OverlayLayer {
  let positioner: HTMLElement | null = null;
  let cleanups: (() => void)[] = [];

  const isInside = (target: Node): boolean =>
    !!positioner &&
    (positioner.contains(target) ||
      !!options.anchor()?.contains(target) ||
      !!options.trigger?.()?.contains(target) ||
      isOverlayAbove(positioner, target));

  const place = (): void => {
    const anchor = options.anchor();
    const win = anchor?.ownerDocument.defaultView;
    if (!positioner || !anchor || !win) return;
    options.beforePlace?.(positioner);
    positioner.style.maxHeight = "";
    positioner.style.left = "0px";
    positioner.style.top = "0px";
    const placed = computeFloatingPosition(
      options.anchorRect?.() ?? anchor.getBoundingClientRect(),
      { width: positioner.offsetWidth, height: positioner.offsetHeight },
      {
        width: win.document.documentElement.clientWidth || win.innerWidth,
        height: win.innerHeight,
      },
      {
        side: options.side(),
        align: options.align(),
        offset: options.offset(),
      },
    );
    positioner.style.left = `${Math.round(placed.x)}px`;
    positioner.style.top = `${Math.round(placed.y)}px`;
    positioner.style.maxHeight = `${placed.maxHeight}px`;
    positioner.setAttribute("data-side", placed.side);
    positioner.setAttribute("data-align", placed.align);
    positioner.setAttribute("data-placed", "");
  };

  const detach = (): void => {
    for (const fn of cleanups.splice(0)) fn();
    positioner = null;
  };

  return {
    element: () => positioner,
    attach(el) {
      detach();
      positioner = el;
      const doc = el.ownerDocument;
      cleanups = [
        bindLayer(el, {
          contains: isInside,
          onDismiss: (reason) => {
            if (reason === "outside-press") {
              if (!options.keepOpenOnOutsideClick?.()) options.close(false);
              return;
            }
            // Focus is in an overlay above that is not in the stack: its key.
            const active = doc.activeElement;
            const lost = !active || active === doc.body;
            if (!lost && isOverlayAbove(el, active)) return;
            // Focus elsewhere on the page (a card opened by hover) stays where it is.
            options.close(lost || isInside(active));
          },
        }),
      ];
      if (!options.keepOpenOnFocusOut) {
        const onFocusOut = (event: FocusEvent): void => {
          const next = event.relatedTarget;
          // `null`: focus left the window, or a click on something unfocusable (the
          // press outside owns clicks).
          if (next instanceof Node && !isInside(next) && !inToaster(next))
            options.close(false);
        };
        el.addEventListener("focusout", onFocusOut);
        cleanups.push(() => el.removeEventListener("focusout", onFocusOut));
      }
      if (doc.defaultView) {
        cleanups.push(
          listenForReposition(doc.defaultView, el, options.anchor, place),
        );
      }
      place();
    },
    detach,
    place,
  };
}

/**
 * Puts an open dialog, sheet or drawer in the stack of layers: Escape while focus fell to
 * `<body>` dismisses the topmost overlay, whichever kind it is, and a press in the dialog
 * leaves the popover it was opened from alone. Returns the function that takes it out.
 */
export function bindModalLayer(
  host: HTMLElement,
  dismiss: () => void,
): () => void {
  const doc = host.ownerDocument;
  return bindLayer(host, {
    // Its scrim covers the page and handles its own presses.
    contains: () => true,
    onDismiss: (reason) => {
      if (reason !== "escape-key") return;
      // With focus on an element, the panel's own handler already had the key.
      const active = doc.activeElement;
      if (!active || active === doc.body || active === doc.documentElement)
        dismiss();
    },
  });
}

/** Handles Escape in a trigger or a panel, before an enclosing dialog's own handler. */
export function closeOnEscape(
  event: OverlayKeyEvent,
  close: (restoreFocus: boolean) => void,
): boolean {
  if (event.key !== "Escape") return false;
  event.preventDefault();
  event.stopPropagation();
  close(true);
  return true;
}

/** A key on the trigger of an open popover: Escape closes it, Tab moves into its panel. */
export function popoverTriggerKeyDown(
  event: OverlayKeyEvent,
  positioner: HTMLElement | null,
  close: (restoreFocus: boolean) => void,
  tabIntoPanel = true,
): void {
  if (closeOnEscape(event, close)) return;
  if (event.key !== "Tab" || event.shiftKey || !positioner || !tabIntoPanel)
    return;
  // The panel sits right after its trigger in the Tab order.
  const first = tabbableElements(positioner)[0];
  if (first) {
    event.preventDefault();
    first.focus();
  }
}

/** A key in a popover's panel: Escape closes it, Tab leaves it around the trigger. */
export function popoverPanelKeyDown(
  event: OverlayKeyEvent,
  positioner: HTMLElement | null,
  trigger: HTMLElement | null,
  close: (restoreFocus: boolean) => void,
  manageTab = true,
): void {
  if (closeOnEscape(event, close)) return;
  if (event.key !== "Tab" || !positioner || !manageTab) return;
  // The panel's Tab stops sit between the trigger and whatever follows it.
  const stops = tabbableElements(positioner);
  const active = positioner.ownerDocument.activeElement;
  if (event.shiftKey && active === stops[0]) {
    event.preventDefault();
    trigger?.focus();
  } else if (!event.shiftKey && active === stops[stops.length - 1]) {
    // Focus the trigger and let the browser's own Tab move on from there.
    close(true);
  }
}

/** Moves focus into a popover: `[autofocus]`, else its first control, else the panel. */
export function focusPopoverPanel(panel: Element | null | undefined): void {
  if (!(panel instanceof HTMLElement)) return;
  const target =
    panel.querySelector<HTMLElement>("[autofocus], [data-autofocus]") ??
    tabbableElements(panel)[0];
  if (target) target.focus();
  else focusPanelItself(panel);
}

/** Focuses the panel, made focusable when it is not. */
export function focusPanelItself(panel: HTMLElement): void {
  if (!panel.hasAttribute("tabindex")) panel.setAttribute("tabindex", "-1");
  panel.focus();
}
