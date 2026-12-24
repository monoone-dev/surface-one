import { createElement, type ElementType } from "react";
import type { PartProps } from "@ui-sdk/react/primitive";

type Props = Record<string, unknown>;

/** Attributes the owner of a part may replace (`role="group"` on a region, a `data-slot`). */
const OWNED = /^(role$|data-|aria-)/;

/**
 * The element props of a UI SDK part (`usePart`) rendered as `tag` — an element or a
 * component, the `as` of our polymorphic parts. UI SDK merges the handlers and the ref;
 * the owner's `role`, `data-*` and `aria-*` win over the part's, as on `definePart`.
 */
export function renderPart(
  tag: ElementType | `sone-${string}`,
  className: string | undefined,
  props: object,
): PartProps<"div"> {
  const owned = Object.fromEntries(
    Object.entries(props).filter(
      ([name, value]) => OWNED.test(name) && value !== undefined,
    ),
  );
  return {
    ...(props as Props),
    // `className` last, where every other part prints it.
    render: (part) =>
      createElement(tag, { ...(part as Props), ...owned, className }),
  };
}
