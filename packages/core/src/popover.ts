// The popover trigger outside Angular: the twin of `sonePopoverTrigger`
// (packages/angular/popover/overlay-trigger.ts) for the Vue and React SonePopover.
// Browser-only.
import type { FloatingAlign, FloatingSide } from "./angular";
import {
  createOverlayLayer,
  focusPopoverPanel,
  overlayPanelId,
  popoverPanelKeyDown,
  popoverTriggerKeyDown,
  type OverlayKeyEvent,
} from "./overlay";

export interface PopoverTriggerOptions {
  /** The trigger element. */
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
  /**
   * Move focus into the panel on open and Tab from the trigger into it (on by default);
   * off for a non-modal preview such as a hover card, where focus stays on the trigger.
   */
  readonly moveFocus?: () => boolean;
}

export interface PopoverTrigger {
  /** The trigger's click: opens, or closes an open popover. */
  triggerClick(): void;
  /** While open: Escape closes (focus back on the trigger), Tab moves into the panel. */
  triggerKeyDown(event: OverlayKeyEvent): void;
  /** The positioner is in the DOM: place it, listen, move focus in. */
  attached(): void;
  /** The positioner is (about to be) removed. Safe to call more than once. */
  detached(): void;
  /** Closes the popover; with `restoreFocus` (or focus inside it), focus goes back to the trigger. */
  close(restoreFocus?: boolean): void;
  /** Re-measures and re-places the open panel. */
  reposition(): void;
}

/**
 * A popover trigger (spartan/ui `brnPopoverTrigger`): the panel floats next to the
 * trigger (`computeFloatingPosition`, flipped when that side lacks room, re-placed on
 * scroll and resize), takes focus (`[autofocus]`, else its first control, else itself),
 * sits right after the trigger in the Tab order, and closes on Escape, on a click
 * outside or when focus leaves it, giving focus back to the trigger.
 */
export function createPopoverTrigger(
  options: PopoverTriggerOptions,
): PopoverTrigger {
  const layer = createOverlayLayer({
    anchor: options.trigger,
    side: options.side,
    align: options.align,
    offset: options.offset,
    keepOpenOnOutsideClick: options.keepOpenOnOutsideClick,
    close: (restoreFocus) => close(restoreFocus),
  });
  const movesFocus = (): boolean => options.moveFocus?.() ?? true;

  const close = (restoreFocus = false): void => {
    const positioner = layer.element();
    const focusWasInside = !!positioner?.contains(
      positioner.ownerDocument.activeElement,
    );
    detached();
    options.setOpen(false);
    if (restoreFocus || focusWasInside) options.trigger()?.focus();
  };

  const onPanelKeydown = (event: KeyboardEvent): void =>
    popoverPanelKeyDown(event, layer.element(), options.trigger(), close);

  const detached = (): void => {
    layer.element()?.removeEventListener("keydown", onPanelKeydown);
    layer.detach();
  };

  return {
    triggerClick() {
      if (options.isOpen()) {
        close(false);
        return;
      }
      options.setOpen(true);
    },
    triggerKeyDown(event) {
      if (!options.isOpen()) return;
      popoverTriggerKeyDown(event, layer.element(), close, movesFocus());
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
      if (panel instanceof HTMLElement && !panel.id)
        panel.id = overlayPanelId();
      positioner.addEventListener("keydown", onPanelKeydown);
      layer.attach(positioner);
      if (movesFocus()) focusPopoverPanel(panel);
    },
    detached,
    close,
    reposition: layer.place,
  };
}
