/**
 * The choice group's radio behaviour (one Tab stop, arrow keys that move AND select) and
 * state attributes, defined once on UI SDK (`@ui-sdk/core`) and rendered by the Angular,
 * Vue and React components through their UI SDK adapters. Angular-free: the twins bundle it
 * through the private core package. Not part of the entry point.
 */
import {
  createRovingFocus,
  definePrimitive,
  type PrimitiveContext,
  type PrimitiveOptions,
} from "@ui-sdk/core";

export type ChoicePrimitiveOptions = {
  orientation?: "vertical" | "horizontal" | null;
  /** A card outside any group: a pressed / not-pressed toggle, in the Tab order. */
  standalone?: boolean;
} & PrimitiveOptions;

export interface ChoicePrimitiveState {
  orientation: "vertical" | "horizontal" | null;
  standalone: boolean;
  /** The card with the Tab stop. */
  stop: string | null;
}

export type ChoiceCardProps = {
  /** Names the card in the group; unique. */
  value: string;
  selected?: boolean;
  orientation?: "vertical" | "horizontal";
  /** The card shows an indicator and makes room for it. */
  indicator?: boolean;
  /** `aria-checked` instead of `aria-pressed`: always in a group, by the owner's `role` outside one. */
  radio?: boolean;
  /**
   * What the owner told the card, if the component can see it. The page has the last word:
   * a disabled `<fieldset>` counts too.
   */
  disabled?: boolean;
  /** The Tab stop while rendering on the server, which only the group's component can tell. */
  first?: boolean;
};

// Read from the DOM when a key is pressed on purpose: owners bind the native `disabled`
// (or a disabled `<fieldset>` wraps the set).
const isDisabled = (el: Element | null | undefined): boolean =>
  !!el &&
  (el.matches(":disabled") || el.getAttribute("aria-disabled") === "true");

function choiceApi(
  context: PrimitiveContext<
    ChoicePrimitiveOptions,
    ChoicePrimitiveState,
    string
  >,
) {
  return {
    /** The checked card, else the first enabled one. */
    roving: createRovingFocus<ChoicePrimitiveState, ChoiceCardProps>(context, {
      slot: "card",
      key: "stop",
      orientation: () => "both",
      loop: () => true,
      remember: false,
      disabled: ({ props }) => !!props.disabled,
      focusable: ({ key }) => !isDisabled(context.element("card", key)),
      preferred: ({ props }) => !!props.selected,
      claims: (_state, { props }) => !!props.first,
    }),
    cardElement: (key: string) => context.element("card", key),
  };
}

const definition = /* @__PURE__ */ definePrimitive({
  // Names the parts too: `data-slot="choice-group"`, `"choice-card"`.
  name: "choice",
  options: { orientation: "value", standalone: "boolean" },
  state: (_options: ChoicePrimitiveOptions): ChoicePrimitiveState => ({
    orientation: null,
    standalone: false,
    stop: null,
  }),
  sync: (options) => ({
    orientation: options.orientation ?? null,
    standalone: options.standalone ?? false,
  }),
  api: choiceApi,
  slots: (slot) => ({
    group: slot({
      role: "radiogroup",
      keys: { none: "The focused card handles them." },
      attrs: (state) => ({
        "aria-orientation": state.orientation ?? undefined,
      }),
    }),

    card: slot<ChoiceCardProps>({
      props: {
        value: "string",
        selected: "boolean",
        orientation: "string",
        indicator: "boolean",
        radio: "boolean",
        disabled: "boolean",
        first: "boolean",
      },
      attrs: (state, part) => {
        const { selected, orientation, indicator, radio } = part.props;
        return {
          // `undefined` leaves a lone card the role its owner gave it.
          role: radio ? "radio" : undefined,
          "data-state": selected ? "checked" : "unchecked",
          "data-orientation": orientation ?? "vertical",
          "data-with-indicator": indicator ? "" : undefined,
          "aria-checked": radio ? String(!!selected) : undefined,
          "aria-pressed": radio ? undefined : String(!!selected),
          tabindex: state.standalone
            ? undefined
            : part.api.roving.tabIndex(state, part),
        };
      },
      on: {
        // As a native radio group: the card focus moves to is selected too, by its own click.
        keydown(event, { api, el, store }) {
          if (!el || store.get().standalone) return;
          const moved = api.roving.keydown(event, el);
          const card = moved && api.cardElement(moved.key);
          if (card && card.getAttribute("aria-checked") !== "true")
            card.click();
        },
      },
      bind: (el, part) => part.api.roving.bind(el, part),
    }),
  }),
});

type Definition = typeof definition;
/** Named, so the published declarations point at it instead of spelling it out at every use. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- an alias would be spelled out again
export interface ChoicePrimitive extends Definition {}

export const choicePrimitive: ChoicePrimitive = definition;
