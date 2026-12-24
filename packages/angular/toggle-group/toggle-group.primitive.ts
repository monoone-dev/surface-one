/**
 * The behaviour and state attributes of the toggle group and the tabs list, defined once
 * on UI SDK (`@ui-sdk/core`) and rendered by the Angular, Vue and React components through
 * their UI SDK adapters. Angular-free: the twins bundle it through the private core
 * package. Not part of the entry point — React Native has no DOM to rove in.
 */
import {
  createChange,
  createRovingFocus,
  definePrimitive,
  type ChangeDetails,
  type PrimitiveContext,
  type PrimitiveOptions,
  type RovingFocus,
} from "@ui-sdk/core";

type Orientation = "horizontal" | "vertical";
type GroupType = "single" | "multiple";
type GroupValue = string | readonly string[] | null;

const toList = (value: GroupValue): readonly string[] =>
  value === null ? [] : typeof value === "string" ? [value] : value;

/** An item its owner marked `aria-disabled` stays in the page but out of the arrow keys' way. */
const isAriaDisabled = (el: Element | null | undefined): boolean =>
  el?.getAttribute("aria-disabled") === "true";

/** The group answers the arrow keys, Home and End for the item that has focus. */
function moveFocus(
  roving: Pick<RovingFocus, "keydown">,
  event: KeyboardEvent,
  group: HTMLElement | null | undefined,
): void {
  const item = group?.ownerDocument.activeElement;
  if (item) roving.keydown(event, item as HTMLElement);
}

export type ToggleGroupPrimitiveOptions = {
  value?: GroupValue;
  defaultValue?: GroupValue;
  onValueChange?: (
    value: GroupValue,
    details: ChangeDetails<"item-press" | "imperative">,
  ) => void;
  /** The group presses its items; `null`: each item's `pressed` decides, all in the Tab order. */
  type?: GroupType | null;
  orientation?: Orientation;
  disabled?: boolean;
} & PrimitiveOptions;

export interface ToggleGroupPrimitiveState {
  value: GroupValue;
  type: GroupType | null;
  orientation: Orientation;
  disabled: boolean;
  /** The item with the Tab stop. */
  stop: string | null;
}

export type ToggleGroupItemProps = {
  /** Names the item in the group; unique. */
  value: string;
  /** The owner gave no `value`: the name is made up, so the group cannot press the item. */
  unnamed?: boolean;
  /** Pressed, when the group does not decide. */
  pressed?: boolean;
  disabled?: boolean;
};

const isPressable = (
  state: ToggleGroupPrimitiveState,
  props: ToggleGroupItemProps,
): boolean => state.type !== null && !props.unnamed;

function toggleGroupApi(
  context: PrimitiveContext<
    ToggleGroupPrimitiveOptions,
    ToggleGroupPrimitiveState,
    string
  >,
) {
  const { store, element } = context;
  const change = createChange(context);
  const stopsAt = (state: ToggleGroupPrimitiveState, key: string): boolean =>
    toList(state.value)[0] === key;
  return {
    toggle(item: string, event?: Event): void {
      const { value, type, disabled } = store.get();
      if (disabled) return;
      const list = toList(value);
      const on = list.includes(item);
      const next =
        type === "multiple"
          ? on
            ? list.filter((v) => v !== item)
            : [...list, item]
          : on
            ? null
            : item;
      change("value", next, {
        reason: event ? "item-press" : "imperative",
        event,
      });
    },
    /** One Tab stop: the item focused last, else the first pressed one, else the first enabled one. */
    roving: createRovingFocus<ToggleGroupPrimitiveState, ToggleGroupItemProps>(
      context,
      {
        slot: "item",
        key: "stop",
        orientation: () => store.get().orientation,
        loop: () => true,
        focusable: ({ key, props }) =>
          !store.get().disabled &&
          !props.disabled &&
          !isAriaDisabled(element("item", key)),
        preferred: ({ key }) => stopsAt(store.get(), key),
        claims: (state, { key, props }) =>
          toList(state.value).length > 0
            ? stopsAt(state, key)
            : !state.disabled && !props.disabled,
      },
    ),
  };
}

const toggleGroup = /* @__PURE__ */ definePrimitive({
  // Names the parts too: `data-slot="toggle-group"`, `"toggle-group-item"`.
  name: "toggle-group",
  options: {
    value: "value",
    defaultValue: "value",
    onValueChange: "callback",
    type: "string",
    orientation: "string",
    disabled: "boolean",
  },
  state: (options: ToggleGroupPrimitiveOptions): ToggleGroupPrimitiveState => ({
    value: options.defaultValue ?? null,
    type: null,
    orientation: "horizontal",
    disabled: false,
    stop: null,
  }),
  sync: (options) => ({
    type: options.type ?? null,
    orientation: options.orientation ?? "horizontal",
    disabled: options.disabled ?? false,
    ...(options.value === undefined ? {} : { value: options.value }),
  }),
  api: toggleGroupApi,
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({ "data-orientation": state.orientation }),
      on: { keydown: (event, { api, el }) => moveFocus(api.roving, event, el) },
    }),

    item: slot<ToggleGroupItemProps>({
      props: {
        value: "string",
        unnamed: "boolean",
        pressed: "boolean",
        disabled: "boolean",
      },
      attrs: (state, part) => {
        const { props, api } = part;
        const on = isPressable(state, props)
          ? toList(state.value).includes(props.value)
          : !!props.pressed;
        return {
          "data-state": on ? "on" : "off",
          "aria-pressed": String(on),
          disabled: state.disabled || props.disabled ? "" : undefined,
          tabindex: state.type ? api.roving.tabIndex(state, part) : undefined,
        };
      },
      press({ api, props, store }, event) {
        if (!props.disabled && isPressable(store.get(), props))
          api.toggle(props.value, event);
      },
      bind: (el, part) => part.api.roving.bind(el, part),
    }),
  }),
});

type ToggleGroupDefinition = typeof toggleGroup;
/** Named, so the published declarations point at it instead of spelling it out at every use. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- an alias would be spelled out again
export interface ToggleGroupPrimitive extends ToggleGroupDefinition {}

export const toggleGroupPrimitive: ToggleGroupPrimitive = toggleGroup;

export type TabsPrimitiveOptions = {
  orientation?: Orientation;
  /** A trigger outside any list: its own `active` alone decides whether Tab reaches it. */
  standalone?: boolean;
} & PrimitiveOptions;

export interface TabsPrimitiveState {
  orientation: Orientation;
  standalone: boolean;
  /** The trigger with the Tab stop. */
  stop: string | null;
}

export type TabsTriggerProps = {
  /** Names the trigger in the list; unique. */
  value: string;
  active?: boolean;
  /** A real `role="tab"`; without it the trigger is a pressed / not-pressed button. */
  tab?: boolean;
};

function tabsApi(
  context: PrimitiveContext<TabsPrimitiveOptions, TabsPrimitiveState, string>,
) {
  const { store, element } = context;
  return {
    /** A tablist is one Tab stop (WAI-ARIA Tabs): the active tab, or the one that has focus. */
    roving: createRovingFocus<TabsPrimitiveState, TabsTriggerProps>(context, {
      slot: "trigger",
      key: "stop",
      orientation: () => store.get().orientation,
      loop: () => true,
      remember: false,
      focusable: ({ key }) => {
        const el = element("trigger", key);
        return !el?.matches(":disabled") && !isAriaDisabled(el);
      },
      preferred: ({ props }) => !!props.active,
      claims: (_state, { props }) => !!props.active,
    }),
  };
}

const tabs = /* @__PURE__ */ definePrimitive({
  // Names the parts too: `data-slot="tabs-list"`, `"tabs-trigger"`.
  name: "tabs",
  options: { orientation: "string", standalone: "boolean" },
  state: (_options: TabsPrimitiveOptions): TabsPrimitiveState => ({
    orientation: "horizontal",
    standalone: false,
    stop: null,
  }),
  sync: (options) => ({
    orientation: options.orientation ?? "horizontal",
    standalone: options.standalone ?? false,
  }),
  api: tabsApi,
  slots: (slot) => ({
    list: slot({
      attrs: (state) => ({ "data-orientation": state.orientation }),
      on: { keydown: (event, { api, el }) => moveFocus(api.roving, event, el) },
    }),

    trigger: slot<TabsTriggerProps>({
      props: { value: "string", active: "boolean", tab: "boolean" },
      attrs: (state, part) => {
        const { active, tab } = part.props;
        const stop = state.standalone
          ? active
            ? "0"
            : "-1"
          : part.api.roving.tabIndex(state, part);
        return {
          "data-state": active ? "active" : "inactive",
          "aria-selected": tab ? String(!!active) : undefined,
          tabindex: tab ? stop : undefined,
          "aria-pressed": tab ? undefined : String(!!active),
        };
      },
      bind: (el, part) => part.api.roving.bind(el, part),
    }),
  }),
});

type TabsDefinition = typeof tabs;
/** Named, so the published declarations point at it instead of spelling it out at every use. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- an alias would be spelled out again
export interface TabsPrimitive extends TabsDefinition {}

export const tabsPrimitive: TabsPrimitive = tabs;
