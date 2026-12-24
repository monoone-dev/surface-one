/**
 * The dock's toolbar behaviour (one Tab stop, arrow keys, Home / End) and state attributes,
 * defined once on UI SDK (`@ui-sdk/core`) and rendered by the Angular, Vue and React
 * components through their UI SDK adapters. Angular-free: the twins bundle it through the
 * private core package. Not part of the entry point.
 */
import {
  createRovingFocus,
  definePrimitive,
  type PrimitiveContext,
  type PrimitiveOptions,
} from "@ui-sdk/core";

type Orientation = "horizontal" | "vertical";

export type DockPrimitiveOptions = {
  orientation?: Orientation;
  /** A tool outside any dock: a plain button, in the Tab order. */
  standalone?: boolean;
} & PrimitiveOptions;

export interface DockPrimitiveState {
  orientation: Orientation;
  standalone: boolean;
  /** The tool with the Tab stop. */
  stop: string | null;
}

export type DockItemProps = {
  /** Names the tool in the dock; unique. */
  value: string;
  /** `true` / `false`: a toggle; unset: a plain button. */
  active?: boolean;
  disabled?: boolean;
  /**
   * The Tab stop in server HTML, if the component knows its tools by then; otherwise the
   * first enabled tool, until the page runs.
   */
  first?: boolean;
};

function dockApi(
  context: PrimitiveContext<DockPrimitiveOptions, DockPrimitiveState, string>,
) {
  return {
    /** The last focused tool, else the active one, else the first. */
    roving: createRovingFocus<DockPrimitiveState, DockItemProps>(context, {
      slot: "item",
      key: "stop",
      orientation: () => context.store.get().orientation,
      loop: () => true,
      focusable: ({ props }) => !props.disabled,
      preferred: ({ props }) => !!props.active,
      claims: (_state, { props }) => props.first ?? !props.disabled,
    }),
  };
}

const definition = /* @__PURE__ */ definePrimitive({
  // Names the parts too: `data-slot="dock"`, `"dock-item"`.
  name: "dock",
  options: { orientation: "string", standalone: "boolean" },
  state: (_options: DockPrimitiveOptions): DockPrimitiveState => ({
    orientation: "horizontal",
    standalone: false,
    stop: null,
  }),
  sync: (options) => ({
    orientation: options.orientation ?? "horizontal",
    standalone: options.standalone ?? false,
  }),
  api: dockApi,
  slots: (slot) => ({
    root: slot({
      role: "toolbar",
      keys: { none: "The focused tool handles them." },
    }),

    item: slot<DockItemProps>({
      props: {
        value: "string",
        active: "boolean",
        disabled: "boolean",
        first: "boolean",
      },
      attrs: (state, part) => {
        const { active, disabled } = part.props;
        return {
          type: "button",
          "aria-pressed": active === undefined ? undefined : String(active),
          "data-active": active ? "" : undefined,
          tabindex: state.standalone
            ? undefined
            : part.api.roving.tabIndex(state, part),
          disabled: disabled ? "" : undefined,
        };
      },
      on: {
        keydown(event, { api, el, store }) {
          if (el && !store.get().standalone) api.roving.keydown(event, el);
        },
      },
      bind: (el, part) => part.api.roving.bind(el, part),
    }),
  }),
});

type Definition = typeof definition;
/** Named, so the published declarations point at it instead of spelling it out at every use. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- an alias would be spelled out again
export interface DockPrimitive extends Definition {}

export const dockPrimitive: DockPrimitive = definition;
