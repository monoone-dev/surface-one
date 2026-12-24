import {
  defineComponent,
  getCurrentInstance,
  inject,
  provide,
  useId,
  type InjectionKey,
  type PropType,
  type VNode,
} from "vue";
import { usePrimitive, type PrimitiveHandle } from "@ui-sdk/vue/primitive";

import {
  choicePrimitive,
  type ChoicePrimitive,
} from "@surface-one/core/choice-card-primitive";

import { asProp, definePart, renderAs } from "../../utils/part";
import { partAttrs } from "../../utils/ui-sdk";
import { flatten, hasPart } from "../../utils/vnodes";

export type ChoiceOrientation = "vertical" | "horizontal";

interface ChoiceGroupContext {
  /** The UI SDK instance the cards render from. */
  readonly group: PrimitiveHandle<ChoicePrimitive>;
  /** The tab stop among the cards the group's own slot renders, known while rendering. */
  readonly renderedStop: () => VNode | undefined;
}

const CHOICE_GROUP: InjectionKey<ChoiceGroupContext> =
  Symbol("SoneChoiceGroup");

/** A boolean prop as written in a template: `selected`, `:selected="true"` or `selected=""`. */
const isOn = (value: unknown): boolean =>
  value === true || value === "" || value === "true";

/**
 * `[soneChoiceGroup]` — a `radiogroup` of choice cards: one Tab stop (the checked
 * card), arrow keys move AND select, as a native radio group does.
 */
export const SoneChoiceGroup = defineComponent({
  name: "SoneChoiceGroup",
  props: {
    ...asProp,
    orientation: {
      type: String as PropType<ChoiceOrientation | null>,
      default: null,
    },
  },
  setup(props, { slots }) {
    const group = usePrimitive(choicePrimitive, () => ({
      orientation: props.orientation,
    }));
    let renderedStop: VNode | undefined;
    provide(CHOICE_GROUP, { group, renderedStop: () => renderedStop });

    return () => {
      const children = slots.default?.() ?? [];
      // The server renders each card before the next one registers, so a later
      // checked card is not known yet: pick the tab stop from the slot's vnodes.
      const own = flatten(children).filter((v) => v.type === SoneChoiceCard);
      renderedStop =
        own.find((v) => isOn(v.props?.["selected"])) ??
        own.find((v) => !isOn(v.props?.["disabled"])) ??
        own[0];
      return renderAs(props.as ?? "div", group.slot("group"), {
        default: () => children,
      });
    };
  },
});

/**
 * `[soneChoiceCard]` — a large selectable card (a `<button>` by default). Inside a
 * `SoneChoiceGroup` it is a `radio`; alone it is a pressed / not-pressed toggle.
 */
export const SoneChoiceCard = defineComponent({
  name: "SoneChoiceCard",
  props: {
    ...asProp,
    selected: { type: Boolean, default: false },
    orientation: {
      type: String as PropType<ChoiceOrientation>,
      default: "vertical",
    },
  },
  setup(props, { slots, attrs }) {
    const context = inject(CHOICE_GROUP, null);
    const group =
      context?.group ??
      usePrimitive(choicePrimitive, () => ({ standalone: true }));
    const value = useId();
    const instance = getCurrentInstance();

    return () => {
      const role = context ? "radio" : (attrs["role"] as string | undefined);
      const children = slots.default?.() ?? [];
      return renderAs(
        props.as ?? "button",
        partAttrs(
          group,
          "card",
          {
            value,
            selected: props.selected,
            orientation: props.orientation,
            indicator: hasPart(flatten(children), SoneChoiceCardIndicator),
            radio: role === "radio",
            disabled: isOn(attrs["disabled"]),
            // The server cannot see the page: the group's render-time answer.
            first: !!context && context.renderedStop() === instance?.vnode,
          },
          { class: "choice-card" },
        ),
        { default: () => children },
      );
    };
  },
});

export const SoneChoiceCardTitle = definePart({
  name: "SoneChoiceCardTitle",
  tag: "span",
  className: "choice-card-title",
  slot: "choice-card-title",
});

export const SoneChoiceCardDescription = definePart({
  name: "SoneChoiceCardDescription",
  tag: "span",
  className: "choice-card-description",
  slot: "choice-card-description",
});

/** The check / radio dot; a card with one makes room for it. */
export const SoneChoiceCardIndicator = defineComponent({
  name: "SoneChoiceCardIndicator",
  props: asProp,
  setup(props, { slots }) {
    return () =>
      renderAs(
        props.as ?? "span",
        {
          class: "choice-card-indicator",
          "data-slot": "choice-card-indicator",
          "aria-hidden": "true",
        },
        slots,
      );
  },
});
