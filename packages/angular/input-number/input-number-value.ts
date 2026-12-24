// The arithmetic and keys of a number field, with no framework in it: the Angular
// `sone-input-number` and the Vue, React and React Native `SoneInputNumber` (through
// @surface-one/core) share it.

export interface NumberLimits {
  readonly min: number | null;
  readonly max: number | null;
  readonly step: number;
}

/** Clamps to `min` / `max` and rounds to the step's decimals. */
export function clampNumber(n: number, limits: NumberLimits): number {
  let v = n;
  if (limits.min !== null) v = Math.max(v, limits.min);
  if (limits.max !== null) v = Math.min(v, limits.max);
  const decimals = (String(limits.step).split(".")[1] ?? "").length;
  return Number(v.toFixed(decimals));
}

/**
 * The value a field stands for while `draft` is typed in it (`null`: nothing typed, the
 * value stands): empty text is `null`, a number is clamped, and any other text leaves
 * `value` as it was.
 */
export function numberFromDraft(
  draft: string | null,
  value: number | null,
  limits: NumberLimits,
): number | null {
  if (draft === null) return value;
  const text = draft.trim().replace(",", ".");
  if (text === "") return null;
  const n = Number(text);
  return Number.isFinite(n) ? clampNumber(n, limits) : value;
}

/** The value `times` steps on from what the field shows, typed text included. */
export function stepNumber(
  draft: string | null,
  value: number | null,
  times: number,
  limits: NumberLimits,
): number {
  const from = numberFromDraft(draft, value, limits) ?? limits.min ?? 0;
  return clampNumber(from + limits.step * times, limits);
}

/** What a key in the field asks for: steps, a value, or to take the typed text. */
export type NumberFieldAction =
  | { readonly steps: number }
  | { readonly value: number }
  | { readonly commit: true }
  | null;

/**
 * The WAI-ARIA spinbutton keys: the arrows step, Page Up / Page Down step × 10, Home / End
 * go to `min` / `max` (without one they move the caret), Enter takes the typed text. Keys
 * with Alt, Ctrl or Cmd are the browser's, and Shift+Home / Shift+End select the text.
 */
export function numberFieldKey(
  event: {
    readonly key: string;
    readonly altKey: boolean;
    readonly ctrlKey: boolean;
    readonly metaKey: boolean;
    readonly shiftKey: boolean;
  },
  limits: NumberLimits,
): NumberFieldAction {
  if (event.altKey || event.ctrlKey || event.metaKey) return null;
  const edge = (value: number | null): NumberFieldAction =>
    value === null || event.shiftKey ? null : { value };
  switch (event.key) {
    case "ArrowUp":
      return { steps: 1 };
    case "ArrowDown":
      return { steps: -1 };
    case "PageUp":
      return { steps: 10 };
    case "PageDown":
      return { steps: -10 };
    case "Home":
      return edge(limits.min);
    case "End":
      return edge(limits.max);
    case "Enter":
      return { commit: true };
    default:
      return null;
  }
}
