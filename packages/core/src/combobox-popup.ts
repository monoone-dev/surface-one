// The combobox's listbox popup outside Angular: the twin of `input[soneComboboxInput]`
// (packages/angular/combobox, on the popover family's overlay base) for the Vue and React
// SoneCombobox. The popup renders in an `.overlay-positioner` on `<body>`, placed under
// the whole control and at least as wide; focus stays in the input. Browser-only.
import { createOverlayLayer } from "./overlay";

export interface ComboboxPopupOptions {
  /** The control the popup sits under (the field with its chips and buttons). */
  readonly anchor: () => HTMLElement | null;
  /** The `.overlay-positioner` the framework renders on `<body>` while open. */
  readonly positioner: () => HTMLElement | null;
  /** Closes the popup (the framework re-renders and calls `detached`). */
  readonly close: () => void;
}

export interface ComboboxPopup {
  /** The positioner is in the DOM (or re-rendered): size, place, listen. */
  attached(): void;
  /** The positioner is (about to be) removed. Safe to call more than once. */
  detached(): void;
  /** Scrolls the highlighted option into view. */
  revealActive(): void;
}

/**
 * The popup of a combobox: placed by the popover's layer under the anchor
 * (flipped when there is no room, re-placed on scroll and resize), closed by a press
 * outside the control and the popup. Escape and the other keys are the input's.
 */
export function createComboboxPopup(
  options: ComboboxPopupOptions,
): ComboboxPopup {
  const layer = createOverlayLayer({
    anchor: options.anchor,
    side: () => "bottom",
    align: () => "start",
    offset: () => 4,
    beforePlace: (positioner) => {
      const panel = positioner.firstElementChild;
      const anchor = options.anchor();
      if (anchor && panel instanceof HTMLElement)
        panel.style.minWidth = `${anchor.offsetWidth}px`;
    },
    keepOpenOnFocusOut: true,
    close: () => options.close(),
  });

  const revealActive = (): void => {
    layer
      .element()
      ?.querySelector("[data-highlighted]")
      ?.scrollIntoView?.({ block: "nearest" });
  };

  return {
    attached() {
      const positioner = options.positioner();
      if (!positioner) return;
      if (layer.element() === positioner) {
        layer.place();
        return;
      }
      layer.attach(positioner);
      revealActive();
    },
    detached: layer.detach,
    revealActive,
  };
}
