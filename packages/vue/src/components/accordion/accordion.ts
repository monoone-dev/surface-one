import {
  computed,
  defineComponent,
  h,
  inject,
  provide,
  useId,
  type InjectionKey,
  type PropType,
} from "vue";
import { usePrimitive, type PrimitiveHandle } from "@ui-sdk/vue/primitive";

import type { AccordionType, AccordionValue } from "@surface-one/core";
import {
  accordionPrimitive,
  type AccordionPartProps,
  type AccordionPrimitive,
} from "@surface-one/core/accordion-primitive";

import { useModel } from "../../utils/model";
import { asProp, definePart, renderAs } from "../../utils/part";
import { SoneIcon } from "../icon/icon";

export type { AccordionType, AccordionValue };

type Accordion = PrimitiveHandle<AccordionPrimitive>;

interface AccordionItemContext {
  readonly accordion: Accordion;
  /** What the item's parts tell the primitive. */
  readonly part: () => AccordionPartProps;
}

const ACCORDION: InjectionKey<Accordion> = Symbol("SoneAccordion");
const ITEM: InjectionKey<AccordionItemContext> = Symbol("SoneAccordionItem");

function useItem(part: string): AccordionItemContext {
  const item = inject(ITEM, null);
  if (!item) throw new Error(`${part} needs a SoneAccordionItem`);
  return item;
}

/**
 * `[soneAccordion]` — headed sections that show and hide their content (WAI-ARIA
 * Accordion). `type`, `collapsible`, `v-model` with the open item values.
 */
export const SoneAccordion = defineComponent({
  name: "SoneAccordion",
  props: {
    ...asProp,
    modelValue: {
      type: [String, Array] as PropType<AccordionValue>,
      default: null,
    },
    type: { type: String as PropType<AccordionType>, default: "single" },
    collapsible: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
  },
  emits: { "update:modelValue": (_value: AccordionValue) => true },
  setup(props, { slots, emit }) {
    const value = useModel(
      () => props.modelValue,
      (v) => emit("update:modelValue", v),
    );
    const accordion = usePrimitive(accordionPrimitive, () => ({
      value: value.value,
      onValueChange: (next) => value.set(next),
      type: props.type,
      collapsible: props.collapsible,
      disabled: props.disabled,
    }));
    provide(ACCORDION, accordion);
    return () =>
      renderAs(
        props.as ?? "div",
        accordion.slot("root", {}, { class: "accordion" }),
        slots,
      );
  },
});

/** `[soneAccordionItem]` — one section: a trigger and its content. */
export const SoneAccordionItem = defineComponent({
  name: "SoneAccordionItem",
  props: {
    ...asProp,
    /** Names the item in the accordion's value; unique by default. */
    value: { type: String, default: undefined },
    disabled: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const accordion = inject(ACCORDION, null);
    if (!accordion) throw new Error("SoneAccordionItem needs a SoneAccordion");
    const uid = `sone-accordion-item-${useId()}`;
    const part = computed(() => ({
      value: props.value ?? uid,
      disabled: props.disabled,
    }));
    provide(ITEM, { accordion, part: () => part.value });
    return () =>
      renderAs(
        props.as ?? "div",
        accordion.slot("item", part.value, { class: "accordion-item" }),
        slots,
      );
  },
});

/**
 * `<sone-accordion-trigger>` — the item's heading (`level`) with the button that opens
 * and closes it. The `#icon` slot (or a `SoneAccordionIcon`) replaces the chevron.
 */
export const SoneAccordionTrigger = defineComponent({
  name: "SoneAccordionTrigger",
  props: {
    /** The heading level of the trigger (`aria-level`). */
    level: { type: Number, default: 3 },
  },
  setup(props, { slots }) {
    const { accordion, part } = useItem("SoneAccordionTrigger");
    return () =>
      h(
        "sone-accordion-trigger",
        accordion.slot(
          "header",
          { ...part(), level: props.level },
          { class: "accordion-header" },
        ),
        h(
          "button",
          accordion.slot("trigger", part(), { class: "accordion-trigger" }),
          [
            h("span", { class: "accordion-trigger-label" }, slots.default?.()),
            slots["icon"]?.() ??
              h(
                "span",
                {
                  class: "accordion-icon",
                  "data-slot": "accordion-trigger-icon",
                  "aria-hidden": "true",
                },
                h(SoneIcon, { icon: "chevron-down" }),
              ),
          ],
        ),
      );
  },
});

/** `[soneAccordionContent]` — the region the trigger shows, hidden while closed. */
export const SoneAccordionContent = defineComponent({
  name: "SoneAccordionContent",
  props: { ...asProp },
  setup(props, { slots }) {
    const { accordion, part } = useItem("SoneAccordionContent");
    return () =>
      renderAs(
        props.as ?? "div",
        accordion.slot("content", part(), { class: "accordion-content" }),
        slots,
      );
  },
});

/** `[soneAccordionIcon]` — your own icon in place of the chevron (the trigger's `#icon` slot). */
export const SoneAccordionIcon = definePart({
  name: "SoneAccordionIcon",
  tag: "span",
  className: "accordion-icon",
  slot: "accordion-trigger-icon",
  static: { "aria-hidden": "true" },
});
