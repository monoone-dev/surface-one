"use client";

import {
  createContext,
  createElement,
  useContext,
  useId,
  useMemo,
  type CSSProperties,
  type ElementType,
  type ReactElement,
} from "react";
import { usePart, usePrimitive } from "@ui-sdk/react/primitive";

import {
  tabsPrimitive,
  toggleGroupPrimitive,
} from "@surface-one/core/toggle-group-primitive";

import { cx, flag, type PolymorphicProps } from "../../utils/part";
import { renderPart, type PartOwner } from "../../utils/ui-sdk";

export type ToggleVariant = "default" | "outline" | "dashed";
export type ToggleSize = "sm" | "default" | "lg";
export type ToggleOrientation = "horizontal" | "vertical";
export type TabsVariant = "default" | "line";
/** `single`: one item pressed at a time (pressing it again clears it); `multiple`: any number. */
export type ToggleGroupType = "single" | "multiple";
/** The group's value: the pressed item's value (`single`) or the pressed values (`multiple`). */
export type ToggleGroupValue = string | readonly string[] | null;

/** What the items take from their group, next to its UI SDK instance. */
interface ToggleGroupLook {
  readonly variant: ToggleVariant;
  readonly size: ToggleSize;
}

const ToggleGroupContext = createContext<ToggleGroupLook | null>(null);
const TabsListContext = createContext(false);
const NO_OPTIONS = {};
const STANDALONE = { standalone: true };

export interface SoneToggleGroupOwnProps {
  readonly variant?: ToggleVariant;
  readonly size?: ToggleSize;
  /** The gap between items in spacing units; 0 joins them into one bar. */
  readonly spacing?: number;
  readonly orientation?: ToggleOrientation;
  /** Fill the container's width on one row, every item an equal share. */
  readonly stretch?: boolean;
  /** The group presses its items (`single` / `multiple`); unset, each item's `pressed` decides. */
  readonly type?: ToggleGroupType | null;
  /** The pressed value (`single`, `null` for none) or values (`multiple`), controlled. */
  readonly value?: ToggleGroupValue;
  readonly defaultValue?: ToggleGroupValue;
  readonly onValueChange?: (value: ToggleGroupValue) => void;
  /** Every item disabled. */
  readonly disabled?: boolean;
}

/**
 * `[soneToggleGroup]` — a set of toggle buttons; arrow keys move between them. Without
 * `type` each item takes its own `pressed`; with `type="single"` / `"multiple"` the group
 * presses the items that carry a `value` (`value` / `defaultValue` / `onValueChange`) and
 * is one Tab stop (roving tabindex).
 */
export function SoneToggleGroup<E extends ElementType = "div">({
  as,
  variant = "default",
  size = "default",
  spacing = 0,
  orientation = "horizontal",
  stretch = false,
  type = null,
  value,
  defaultValue = null,
  onValueChange,
  disabled = false,
  className,
  style,
  ...rest
}: PolymorphicProps<E, SoneToggleGroupOwnProps>): ReactElement {
  const group = usePrimitive(toggleGroupPrimitive, {
    ...(value === undefined ? { defaultValue } : { value }),
    onValueChange: (next) => onValueChange?.(next),
    type,
    orientation,
    disabled,
  });
  const look = useMemo<ToggleGroupLook>(
    () => ({ variant, size }),
    [variant, size],
  );
  return (
    <ToggleGroupContext.Provider value={look}>
      {usePart(
        group,
        "root",
        {},
        renderPart(as ?? "div", cx("toggle-group", className), {
          "data-variant": variant,
          "data-size": size,
          "data-spacing": spacing,
          "data-stretch": flag(stretch),
          role: type ? "group" : undefined,
          ...rest,
          style: {
            "--toggle-group-spacing": spacing,
            ...(style as CSSProperties | undefined),
          } as CSSProperties,
        }),
      )}
    </ToggleGroupContext.Provider>
  );
}

export interface SoneToggleGroupItemOwnProps {
  readonly pressed?: boolean;
  /** Its value in a group with `type`: the group presses it. */
  readonly value?: string;
  readonly disabled?: boolean;
}

type ToggleGroupItemProps = PolymorphicProps<
  ElementType,
  SoneToggleGroupItemOwnProps
>;

function ToggleGroupItemPart({
  owner,
  as,
  pressed = false,
  value,
  disabled = false,
  className,
  ...rest
}: ToggleGroupItemProps & {
  readonly owner: PartOwner<typeof toggleGroupPrimitive>;
}): ReactElement | null {
  const group = useContext(ToggleGroupContext);
  const uid = useId();
  const item = useMemo(
    () => ({
      value: value ?? uid,
      unnamed: value === undefined,
      pressed,
      disabled,
    }),
    [value, uid, pressed, disabled],
  );
  return usePart(
    owner,
    "item",
    item,
    renderPart(as ?? "button", cx("toggle", className), {
      "data-variant": group?.variant ?? "default",
      "data-size": group?.size ?? "default",
      ...rest,
    }),
  );
}

/** Outside a group the item is one of its own: no `type`, so `pressed` decides. */
function LoneToggleGroupItem(props: ToggleGroupItemProps): ReactElement {
  const own = usePrimitive(toggleGroupPrimitive, NO_OPTIONS);
  return <ToggleGroupItemPart owner={own} {...props} />;
}

/**
 * `[soneToggleGroupItem]` — takes its variant and size from the group, and its pressed
 * state too when it has a `value` in a group with `type`.
 */
export function SoneToggleGroupItem<E extends ElementType = "button">(
  props: PolymorphicProps<E, SoneToggleGroupItemOwnProps>,
): ReactElement {
  const item = props as ToggleGroupItemProps;
  return useContext(ToggleGroupContext) ? (
    <ToggleGroupItemPart owner={toggleGroupPrimitive} {...item} />
  ) : (
    <LoneToggleGroupItem {...item} />
  );
}

export interface SoneToggleOwnProps {
  readonly variant?: ToggleVariant;
  readonly size?: ToggleSize;
  readonly pressed?: boolean;
}

/** `[soneToggle]` — a single two-state button. */
export function SoneToggle<E extends ElementType = "button">({
  as,
  variant = "default",
  size = "default",
  pressed = false,
  className,
  ...rest
}: PolymorphicProps<E, SoneToggleOwnProps>): ReactElement {
  return createElement(as ?? "button", {
    "data-slot": "toggle",
    "data-variant": variant,
    "data-size": size,
    "data-state": pressed ? "on" : "off",
    "aria-pressed": String(pressed),
    ...rest,
    className: cx("toggle", className),
  });
}

export interface SoneTabsListOwnProps {
  readonly variant?: TabsVariant;
  readonly orientation?: ToggleOrientation;
  /** Fill the container's width, every trigger an equal share. */
  readonly stretch?: boolean;
}

/**
 * `[soneTabsList]` — give it `role="tablist"` (and its triggers `role="tab"`) for real
 * tabs; without the roles it is a row of pressed / not-pressed buttons.
 */
export function SoneTabsList<E extends ElementType = "div">({
  as,
  variant = "default",
  orientation = "horizontal",
  stretch = false,
  className,
  ...rest
}: PolymorphicProps<E, SoneTabsListOwnProps>): ReactElement {
  const isTablist = (rest as { role?: string }).role === "tablist";
  const list = usePrimitive(tabsPrimitive, { orientation });
  return (
    <TabsListContext.Provider value={true}>
      {usePart(
        list,
        "list",
        {},
        renderPart(as ?? "div", cx("tabs-list", className), {
          "data-variant": variant,
          "data-stretch": flag(stretch),
          "aria-orientation":
            isTablist && orientation === "vertical" ? "vertical" : undefined,
          ...rest,
        }),
      )}
    </TabsListContext.Provider>
  );
}

export interface SoneTabsTriggerOwnProps {
  readonly active?: boolean;
  /** An icon-only trigger. */
  readonly icon?: boolean;
}

type TabsTriggerProps = PolymorphicProps<ElementType, SoneTabsTriggerOwnProps>;

function TabsTriggerPart({
  owner,
  as,
  active = false,
  icon = false,
  className,
  ...rest
}: TabsTriggerProps & {
  readonly owner: PartOwner<typeof tabsPrimitive>;
}): ReactElement | null {
  const tab = (rest as { role?: string }).role === "tab";
  const value = useId();
  const trigger = useMemo(() => ({ value, active, tab }), [value, active, tab]);
  return usePart(
    owner,
    "trigger",
    trigger,
    renderPart(as ?? "button", cx("tabs-trigger", className), {
      "data-icon": flag(icon),
      ...rest,
    }),
  );
}

function LoneTabsTrigger(props: TabsTriggerProps): ReactElement {
  const own = usePrimitive(tabsPrimitive, STANDALONE);
  return <TabsTriggerPart owner={own} {...props} />;
}

export function SoneTabsTrigger<E extends ElementType = "button">(
  props: PolymorphicProps<E, SoneTabsTriggerOwnProps>,
): ReactElement {
  const trigger = props as TabsTriggerProps;
  return useContext(TabsListContext) ? (
    <TabsTriggerPart owner={tabsPrimitive} {...trigger} />
  ) : (
    <LoneTabsTrigger {...trigger} />
  );
}
