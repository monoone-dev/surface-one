// Callouts (`> [!note] Title`), as GitHub, Obsidian and Notion exports write them: shared by the
// renderer and the live editor. No Angular import.

export type MarkdownCalloutKind =
  "note" | "tip" | "important" | "warning" | "caution";

/** The title of a callout written without one. */
export type MarkdownCalloutLabel = (kind: MarkdownCalloutKind) => string;

const TITLES_EN: Readonly<Record<MarkdownCalloutKind, string>> = {
  note: "Note",
  tip: "Tip",
  important: "Important",
  warning: "Warning",
  caution: "Caution",
};

export const markdownCalloutLabelEn: MarkdownCalloutLabel = (kind) =>
  TITLES_EN[kind];

const KINDS: Readonly<Record<string, MarkdownCalloutKind>> = {
  note: "note",
  info: "note",
  todo: "note",
  abstract: "note",
  summary: "note",
  example: "note",
  quote: "note",
  tip: "tip",
  hint: "tip",
  success: "tip",
  check: "tip",
  done: "tip",
  important: "important",
  question: "important",
  help: "important",
  faq: "important",
  warning: "warning",
  attention: "warning",
  caution: "caution",
  danger: "caution",
  error: "caution",
  bug: "caution",
  failure: "caution",
  fail: "caution",
  missing: "caution",
};

/** The `[!note] ` a callout's first line starts with (`+` / `-` is Obsidian's fold mark). */
export const CALLOUT_MARK = /^\[!([a-z]+)\][+-]?(?:[ \t]+|$)/i;

export interface MarkdownCallout {
  readonly kind: MarkdownCalloutKind;
  /** The title when the line has none. */
  readonly title: string;
}

/** `null` for a name that is not a known callout: it stays a quote. */
export function markdownCallout(
  name: string,
  label: MarkdownCalloutLabel,
): MarkdownCallout | null {
  const key = name.toLowerCase();
  const kind = Object.hasOwn(KINDS, key) ? KINDS[key] : undefined;
  if (!kind) return null;
  return {
    kind,
    title:
      key === kind ? label(kind) : key.charAt(0).toUpperCase() + key.slice(1),
  };
}

/** The `$localize`d titles; English where the Vue and React twins load this without Angular. */
export function defaultCalloutLabel(): MarkdownCalloutLabel {
  if (typeof $localize !== "function") return markdownCalloutLabelEn;
  const titles: Readonly<Record<MarkdownCalloutKind, string>> = {
    note: $localize`:Title of a callout in a note:Note`,
    tip: $localize`:Title of a callout in a note:Tip`,
    important: $localize`:Title of a callout in a note:Important`,
    warning: $localize`:Title of a callout in a note:Warning`,
    caution: $localize`:Title of a callout in a note:Caution`,
  };
  return (kind) => titles[kind];
}
