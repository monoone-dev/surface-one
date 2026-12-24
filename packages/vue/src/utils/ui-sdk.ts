import type { Primitive, PropsOf, SlotName } from "@ui-sdk/core";
import type { PrimitiveHandle } from "@ui-sdk/vue/primitive";

type Attrs = Record<string, unknown>;

/**
 * The attributes of a UI SDK part with the component's `own` ones merged in, in the order
 * every other part prints them: `class`, what the part derives (`data-slot`, state, ARIA),
 * then the own ones.
 */
export function partAttrs<P extends Primitive, S extends SlotName<P>>(
  handle: PrimitiveHandle<P>,
  slot: S,
  props: PropsOf<P, S>,
  own: Attrs,
): Attrs {
  const { class: cls, ...rest } = handle.slot(slot, props, own);
  const all = Object.entries(rest);
  return {
    ...(cls === undefined ? {} : { class: cls }),
    ...Object.fromEntries([
      ...all.filter(([name]) => !(name in own)),
      ...all.filter(([name]) => name in own),
    ]),
  };
}
