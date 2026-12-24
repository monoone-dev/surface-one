// The − and + buttons of a number field in all three frameworks, on UI SDK's repeating
// press. Angular-free: the private core re-exports this file. Browser-only.
import { bindRepeat } from "@ui-sdk/core";

/**
 * Makes `button` run `step` once when pressed and again and again while held, until `step`
 * returns `false` (at a bound) or the press ends. A finger steps on release, or once held,
 * so a scroll that starts on the button changes nothing; a screen reader's click steps
 * once. Returns the cleanup.
 */
export function bindStepButton(
  button: HTMLElement,
  step: () => boolean,
): () => void {
  return bindRepeat(button, { onStep: () => step() });
}
