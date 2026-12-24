import { createElement, type ElementType } from "react";
import type { usePart, PartProps } from "@ui-sdk/react/primitive";
import type { Primitive } from "@ui-sdk/core";

type Props = Record<string, unknown>;

/** Attributes the owner of a part may replace (`role="group"` on a region, a `data-slot`). */
const OWNED = /^(role$|data-|aria-)/;

/** Whose part it is: the nearest instance of a primitive, or the one of `usePrimitive`. */
export type PartOwner<P extends Primitive> = Parameters<
  typeof usePart<P, never>
>[0];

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
    // The part's attributes first, then the owner's, `className` last: the order every
    // other part prints them in.
    render: (part) => {
      const all = Object.entries(part as Props);
      const own = all.filter(([name]) => name in props);
      const derived = all.filter(([name]) => !(name in props));
      return createElement(tag, {
        ...Object.fromEntries([...derived, ...own]),
        ...owned,
        className,
      });
    },
  };
}
