// What the menu, popover and combobox triggers outside Angular share. The layer itself
// (placement, dismissal, the stack of open layers) is packages/angular/core's, on UI SDK.
export {
  bindInlineLayer,
  bindToasterLayer,
  createOverlayLayer,
  focusPopoverPanel,
  popoverPanelKeyDown,
  popoverTriggerKeyDown,
  type OverlayKeyEvent,
  type OverlayLayer,
} from "../../angular/core/overlay-layer";

let nextPanelId = 0;

/** A fresh id for a panel that has none, for the trigger's `aria-controls`. */
export function overlayPanelId(): string {
  return `sone-overlay-panel-${++nextPanelId}`;
}
