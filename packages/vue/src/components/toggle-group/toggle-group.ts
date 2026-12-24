import {
  defineComponent,
  inject,
  provide,
  useId,
  type InjectionKey,
  type PropType,
} from "vue";
import { usePrimitive, type PrimitiveHandle } from "@ui-sdk/vue/primitive";

import {
  tabsPrimitive,
  toggleGroupPrimitive,
  type TabsPrimitive,
  type ToggleGroupPrimitive,
} from "@surface-one/core/toggle-group-primitive";

import { useModel } from "../../utils/model";
import { asProp, renderAs, flag } from "../../utils/part";
import { partAttrs } from "../../utils/ui-sdk";

export type ToggleVariant = "default" | "outline" | "dashed";
export type ToggleSize = "sm" | "default" | "lg";
export type ToggleOrientation = "horizontal" | "vertical";
export type TabsVariant = "default" | "line";
/** `single`: one item pressed at a time (pressing it again clears it); `multiple`: any number. */
export type ToggleGroupType = "single" | "multiple";
/** The group's value: the pressed item's value (`single`) or the pressed values (`multiple`). */
export type ToggleGroupValue = string | readonly string[] | null;

interface ToggleGroupContext {
  readonly variant: () => ToggleVariant;
  readonly size: () => ToggleSize;
  /** The UI SDK instance the items render from. */
  readonly group: PrimitiveHandle<ToggleGroupPrimitive>;
}

const TOGGLE_GROUP: InjectionKey<ToggleGroupContext> =
  Symbol("SoneToggleGroup");
const TABS_LIST: InjectionKey<PrimitiveHandle<TabsPrimitive>> =
  Symbol("SoneTabsList");

const variantProp = {
  type: String as PropType<ToggleVariant>,
  default: "default",
} as const;
const sizeProp = {
  type: String as PropType<ToggleSize>,
  default: "default",
} as const;
const orientationProp = {
  type: String as PropType<ToggleOrientation>,
  default: "horizontal",
} as const;

/**
 * `[soneToggleGroup]` — a set of toggle buttons; arrow keys move between them. Without
 * `type` each item takes its own `pressed`; with `type="single"` / `"multiple"` the group
 * presses the items that carry a `value` (`v-model`) and is one Tab stop (roving tabindex).
 */
export const SoneToggleGroup = defineComponent({
  name: "SoneToggleGroup",
  props: {
    ...asProp,
    variant: variantProp,
    size: sizeProp,
    /** The gap between items in spacing units; 0 joins them into one bar. */
    spacing: { type: Number, default: 0 },
    orientation: orientationProp,
    /** Fill the container's width on one row, every item an equal share. */
    stretch: { type: Boolean, default: false },
    /** The group presses its items (`single` / `multiple`); unset, each item's `pressed` decides. */
    type: {
      type: String as PropType<ToggleGroupType | null>,
      default: null,
    },
    /** The pressed value (`single`, `null` for none) or values (`multiple`): `v-model`. */
    modelValue: {
      type: [String, Array] as PropType<ToggleGroupValue>,
      default: null,
    },
    /** Every item disabled. */
    disabled: { type: Boolean, default: false },
  },
  emits: {
    "update:modelValue": (_value: ToggleGroupValue) => true,
  },
  setup(props, { slots, emit, attrs }) {
    const value = useModel<ToggleGroupValue>(
      () => props.modelValue,
      (v) => emit("update:modelValue", v),
    );
    const group = usePrimitive(toggleGroupPrimitive, () => ({
      value: value.value,
      onValueChange: (next) => value.set(next),
      type: props.type,
      orientation: props.orientation,
      disabled: props.disabled,
    }));
    provide(TOGGLE_GROUP, {
      variant: () => props.variant,
      size: () => props.size,
      group,
    });
    return () =>
      renderAs(
        props.as ?? "div",
        partAttrs(
          group,
          "root",
          {},
          {
            class: "toggle-group",
            "data-variant": props.variant,
            "data-size": props.size,
            "data-spacing": props.spacing,
            "data-stretch": flag(props.stretch),
            role: attrs["role"] ?? (props.type ? "group" : undefined),
            style: { "--toggle-group-spacing": props.spacing },
          },
        ),
        slots,
      );
  },
});

/**
 * `[soneToggleGroupItem]` — takes its variant and size from the group, and its pressed
 * state too when it has a `value` in a group with `type`.
 */
export const SoneToggleGroupItem = defineComponent({
  name: "SoneToggleGroupItem",
  props: {
    ...asProp,
    pressed: { type: Boolean, default: false },
    /** Its value in a group with `type`: the group presses it. */
    value: { type: String as PropType<string | null>, default: null },
    disabled: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const context = inject(TOGGLE_GROUP, null);
    // Outside a group the item is one of its own: no `type`, so `pressed` decides.
    const group =
      context?.group ?? usePrimitive(toggleGroupPrimitive, () => ({}));
    const uid = useId();
    return () =>
      renderAs(
        props.as ?? "button",
        partAttrs(
          group,
          "item",
          {
            value: props.value ?? uid,
            unnamed: props.value === null,
            pressed: props.pressed,
            disabled: props.disabled,
          },
          {
            class: "toggle",
            "data-variant": context?.variant() ?? "default",
            "data-size": context?.size() ?? "default",
          },
        ),
        slots,
      );
  },
});

/** `[soneToggle]` — a single two-state button. */
export const SoneToggle = defineComponent({
  name: "SoneToggle",
  props: {
    ...asProp,
    variant: variantProp,
    size: sizeProp,
    pressed: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    return () =>
      renderAs(
        props.as ?? "button",
        {
          class: "toggle",
          "data-slot": "toggle",
          "data-variant": props.variant,
          "data-size": props.size,
          "data-state": props.pressed ? "on" : "off",
          "aria-pressed": String(props.pressed),
        },
        slots,
      );
  },
});

/**
 * `[soneTabsList]` — give it `role="tablist"` (and its triggers `role="tab"`) for real
 * tabs; without the roles it is a row of pressed / not-pressed buttons.
 */
export const SoneTabsList = defineComponent({
  name: "SoneTabsList",
  props: {
    ...asProp,
    variant: { type: String as PropType<TabsVariant>, default: "default" },
    orientation: orientationProp,
    /** Fill the container's width, every trigger an equal share. */
    stretch: { type: Boolean, default: false },
  },
  setup(props, { slots, attrs }) {
    const list = usePrimitive(tabsPrimitive, () => ({
      orientation: props.orientation,
    }));
    provide(TABS_LIST, list);
    return () => {
      const isTablist = attrs["role"] === "tablist";
      return renderAs(
        props.as ?? "div",
        partAttrs(
          list,
          "list",
          {},
          {
            class: "tabs-list",
            "data-variant": props.variant,
            "data-stretch": flag(props.stretch),
            "aria-orientation":
              isTablist && props.orientation === "vertical"
                ? "vertical"
                : undefined,
          },
        ),
        slots,
      );
    };
  },
});

export const SoneTabsTrigger = defineComponent({
  name: "SoneTabsTrigger",
  props: {
    ...asProp,
    active: { type: Boolean, default: false },
    /** An icon-only trigger. */
    icon: { type: Boolean, default: false },
  },
  setup(props, { slots, attrs }) {
    const list =
      inject(TABS_LIST, null) ??
      usePrimitive(tabsPrimitive, () => ({ standalone: true }));
    const value = useId();
    return () =>
      renderAs(
        props.as ?? "button",
        partAttrs(
          list,
          "trigger",
          { value, active: props.active, tab: attrs["role"] === "tab" },
          { class: "tabs-trigger", "data-icon": flag(props.icon) },
        ),
        slots,
      );
  },
});
