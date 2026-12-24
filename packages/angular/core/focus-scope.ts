import { InjectionToken } from "@angular/core";

/**
 * A focus scope that owns content portaled OUT of it — the dialog / sheet a popover
 * or menu was opened from. A trigger inside the scope registers its panel here, and
 * the scope then treats the panel's focusable elements as its own: they join its
 * Tab cycle right after `anchor`, and focus in them never counts as "escaped".
 *
 * Provided by `sone-dialog`, `sone-alert-dialog` and `sone-sheet`; looked up with
 * `inject(SONE_FOCUS_SCOPE, { optional: true })` by `sonePopoverTrigger`,
 * `soneMenuTrigger` and `soneTeleportToBody` (with `teleportAnchor`).
 */
export interface SoneFocusScope {
  /** Adds `panel` to this scope right after `anchor`; returns the unregister function. */
  registerPortal(anchor: HTMLElement, panel: HTMLElement): () => void;
}

export const SONE_FOCUS_SCOPE = new InjectionToken<SoneFocusScope>(
  "SONE_FOCUS_SCOPE",
);
