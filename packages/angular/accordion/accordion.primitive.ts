/**
 * The accordion's behaviour and markup, defined once on UI SDK (`@ui-sdk/core`) and
 * rendered by the Angular, Vue and React components through their UI SDK adapters.
 * Angular-free: the twins bundle it through the private core package. Not part
 * of the entry point — React Native has no DOM and keeps to ./accordion-state.
 */
import {
  bindPanel,
  createChange,
  definePrimitive,
  elements,
  hiddenAttrs,
  idPart,
  openAttrs,
  type ChangeDetails,
  type PrimitiveContext,
  type PrimitiveOptions,
} from "@ui-sdk/core";

import {
  isAccordionItemOpen,
  toggleAccordionValue,
  type AccordionType,
  type AccordionValue,
} from "./accordion-state";

export type AccordionChangeReason = "trigger-press" | "imperative";

export type AccordionPrimitiveOptions = {
  value?: AccordionValue;
  defaultValue?: AccordionValue;
  onValueChange?: (
    value: AccordionValue,
    details: ChangeDetails<AccordionChangeReason>,
  ) => void;
  type?: AccordionType;
  collapsible?: boolean;
  disabled?: boolean;
} & PrimitiveOptions;

export interface AccordionPrimitiveState {
  value: AccordionValue;
  type: AccordionType;
  collapsible: boolean;
  disabled: boolean;
}

/** What every part of an item takes: the item it belongs to and whether that is disabled. */
export type AccordionPartProps = { value: string; disabled?: boolean };

export type AccordionHeaderProps = AccordionPartProps & { level?: number };

type Context = PrimitiveContext<
  AccordionPrimitiveOptions,
  AccordionPrimitiveState,
  string
>;

const partProps = { value: "string", disabled: "boolean" } as const;

const stateAttrs = (
  state: AccordionPrimitiveState,
  props: AccordionPartProps,
) => ({
  "data-state": isAccordionItemOpen(state.value, props.value)
    ? "open"
    : "closed",
  "data-disabled": state.disabled || props.disabled ? "" : undefined,
});

/** Where an arrow, Home or End key moves from `at` among `count` triggers, wrapping; `null` for other keys. */
function targetIndex(key: string, at: number, count: number): number | null {
  switch (key) {
    case "ArrowDown":
      return (at + 1) % count;
    case "ArrowUp":
      return (at - 1 + count) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}

function accordionApi(context: Context) {
  const { id, store, element } = context;
  const change = createChange(context);
  return {
    toggle(
      item: string,
      cause: { reason?: AccordionChangeReason; event?: Event } = {},
    ): void {
      const { value: current, type, collapsible } = store.get();
      const next = toggleAccordionValue(current, item, type, collapsible);
      if (next !== current)
        change("value", next, {
          reason: cause.reason ?? "imperative",
          event: cause.event,
        });
    },
    triggerId: (item: string) => `${id}-trigger-${idPart(item)}`,
    contentId: (item: string) => `${id}-content-${idPart(item)}`,
    triggerElement: (item: string) => element("trigger", item),
    /** The enabled triggers of this accordion (not of one nested in it), in document order. */
    triggers: () =>
      elements<AccordionPartProps>(context, "trigger").filter(
        ({ props }) => !store.get().disabled && !props.disabled,
      ),
  };
}

const definition = /* @__PURE__ */ definePrimitive({
  // Names the parts too: `data-slot="accordion"`, `"accordion-item"`, …
  name: "accordion",
  options: {
    value: "value",
    defaultValue: "value",
    onValueChange: "callback",
    type: "string",
    collapsible: "boolean",
    disabled: "boolean",
  },
  state: (options: AccordionPrimitiveOptions): AccordionPrimitiveState => ({
    value: options.defaultValue ?? null,
    type: "single",
    collapsible: false,
    disabled: false,
  }),
  sync: (options) => ({
    type: options.type ?? "single",
    collapsible: options.collapsible ?? false,
    disabled: options.disabled ?? false,
    ...(options.value === undefined ? {} : { value: options.value }),
  }),
  api: accordionApi,
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({
        "data-orientation": "vertical",
        "data-disabled": state.disabled ? "" : undefined,
      }),
    }),

    item: slot<AccordionPartProps>({
      props: partProps,
      attrs: (state, { props }) => stateAttrs(state, props),
    }),

    header: slot<AccordionHeaderProps>({
      role: "heading",
      props: { ...partProps, level: "number" },
      attrs: (state, { props }) => ({
        "aria-level": String(props.level ?? 3),
        "data-state": stateAttrs(state, props)["data-state"],
      }),
    }),

    trigger: slot<AccordionPartProps>({
      props: partProps,
      attrs: (state, { api, props }) => ({
        id: api.triggerId(props.value),
        type: "button",
        "aria-controls": api.contentId(props.value),
        "aria-expanded": String(isAccordionItemOpen(state.value, props.value)),
        ...stateAttrs(state, props),
        disabled: state.disabled || props.disabled ? "" : undefined,
      }),
      press({ api, props, store }, event) {
        if (store.get().disabled || props.disabled) return;
        api.toggle(props.value, { reason: "trigger-press", event });
      },
      on: {
        keydown(event, { api, el }) {
          const triggers = api.triggers().map((trigger) => trigger.el);
          const at = el ? triggers.indexOf(el) : -1;
          if (at < 0) return;
          const to = targetIndex(event.key, at, triggers.length);
          if (to === null) return;
          event.preventDefault();
          triggers[to]?.focus();
        },
      },
    }),

    content: slot<AccordionPartProps>({
      role: "region",
      props: partProps,
      attrs: (state, { api, props }) => {
        const open = isAccordionItemOpen(state.value, props.value);
        return {
          id: api.contentId(props.value),
          "aria-labelledby": api.triggerId(props.value),
          ...stateAttrs(state, props),
          // `bindPanel` writes these two as well; the stylesheets read `data-state`.
          ...openAttrs(open),
          ...hiddenAttrs(open, false),
        };
      },
      // Hands focus back to the trigger when the content closes around it.
      bind(el, part) {
        const { api, store } = part;
        return bindPanel(el, {
          size: () => undefined,
          isOpen: () =>
            isAccordionItemOpen(store.get().value, part.props.value),
          isExiting: () => false,
          isFindable: () => false,
          opening: () => "animate",
          reveal: () => undefined,
          trigger: () => api.triggerElement(part.props.value),
          subscribe: (listener) => store.subscribe(listener),
          settled: () => undefined,
          exited: () => undefined,
        });
      },
    }),
  }),
});

type Definition = typeof definition;
/** Named, so the published declarations point at it instead of spelling it out at every use. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- an alias would be spelled out again
export interface AccordionPrimitive extends Definition {}

export const accordionPrimitive: AccordionPrimitive = definition;
