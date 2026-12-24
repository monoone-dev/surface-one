"use client";

import {
  createContext,
  isValidElement,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  type ElementType,
  type ReactElement,
  type ReactNode,
} from "react";
import { usePart, usePrimitive } from "@ui-sdk/react/primitive";

import { choicePrimitive } from "@surface-one/core/choice-card-primitive";
import { flattenChildren } from "@surface-one/core/react/children";

import { cx, definePart, type PolymorphicProps } from "../../utils/part";
import { renderPart, type PartOwner } from "../../utils/ui-sdk";

export type ChoiceOrientation = "vertical" | "horizontal";

const ChoiceGroupContext = createContext(false);
/** Whether a card the group's own children render is the tab stop, known while rendering. */
const RenderedStopContext = createContext<boolean | undefined>(undefined);

const STANDALONE = { standalone: true };

const isCard = (
  node: ReactNode,
): node is ReactElement<SoneChoiceCardOwnProps & { disabled?: unknown }> =>
  isValidElement(node) && node.type === SoneChoiceCard;

export interface SoneChoiceGroupOwnProps {
  readonly orientation?: ChoiceOrientation | null;
}

/**
 * `[soneChoiceGroup]` — a `radiogroup` of choice cards: one Tab stop (the checked
 * card), arrow keys move AND select, as a native radio group does.
 */
export function SoneChoiceGroup<E extends ElementType = "div">({
  as,
  orientation,
  className,
  children,
  ...rest
}: PolymorphicProps<E, SoneChoiceGroupOwnProps>): ReactElement {
  const group = usePrimitive(choicePrimitive, { orientation });
  // After every commit, on purpose: a card can turn disabled in the page (a `<fieldset>`
  // around the set) without telling the group.
  useLayoutEffect(() => group.api.roving.check());

  // The server (and the first client render) cannot see the DOM: pick the tab stop
  // among the cards the group's own children render.
  const items = flattenChildren(children);
  const own = items.filter(isCard);
  const renderedStop =
    own.find((v) => !!v.props.selected) ??
    own.find((v) => !v.props.disabled) ??
    own[0];

  return (
    <ChoiceGroupContext.Provider value={true}>
      {usePart(
        group,
        "group",
        {},
        renderPart(as ?? "div", className, {
          ...rest,
          children: items.map((child) =>
            isCard(child) ? (
              <RenderedStopContext.Provider
                key={child.key}
                value={child === renderedStop}
              >
                {child}
              </RenderedStopContext.Provider>
            ) : (
              child
            ),
          ),
        }),
      )}
    </ChoiceGroupContext.Provider>
  );
}

export interface SoneChoiceCardOwnProps {
  readonly selected?: boolean;
  readonly orientation?: ChoiceOrientation;
}

type ChoiceCardProps = PolymorphicProps<ElementType, SoneChoiceCardOwnProps>;

function ChoiceCardPart({
  owner,
  as,
  selected = false,
  orientation = "vertical",
  className,
  children,
  ...rest
}: ChoiceCardProps & {
  readonly owner: PartOwner<typeof choicePrimitive>;
}): ReactElement | null {
  const grouped = useContext(ChoiceGroupContext);
  const first = !!useContext(RenderedStopContext);
  const value = useId();
  const own = rest as { role?: string; disabled?: unknown };
  const role = grouped ? "radio" : own.role;
  const radio = role === "radio";
  const disabled = !!own.disabled;
  const indicator = flattenChildren(children as ReactNode).some(
    (c) => isValidElement(c) && c.type === SoneChoiceCardIndicator,
  );
  const card = useMemo(
    () => ({
      value,
      selected,
      orientation,
      indicator,
      radio,
      disabled,
      first,
    }),
    [value, selected, orientation, indicator, radio, disabled, first],
  );
  return usePart(
    owner,
    "card",
    card,
    renderPart(as ?? "button", cx("choice-card", className), {
      ...rest,
      role,
      children,
    }),
  );
}

function LoneChoiceCard(props: ChoiceCardProps): ReactElement {
  const own = usePrimitive(choicePrimitive, STANDALONE);
  return <ChoiceCardPart owner={own} {...props} />;
}

/**
 * `[soneChoiceCard]` — a large selectable card (a `<button>` by default). Inside a
 * `SoneChoiceGroup` it is a `radio`; alone it is a pressed / not-pressed toggle.
 * The owner selects it: `selected` + `onClick`.
 */
export function SoneChoiceCard<E extends ElementType = "button">(
  props: PolymorphicProps<E, SoneChoiceCardOwnProps>,
): ReactElement {
  const card = props as ChoiceCardProps;
  return useContext(ChoiceGroupContext) ? (
    <ChoiceCardPart owner={choicePrimitive} {...card} />
  ) : (
    <LoneChoiceCard {...card} />
  );
}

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
export const SoneChoiceCardIndicator = definePart({
  name: "SoneChoiceCardIndicator",
  tag: "span",
  className: "choice-card-indicator",
  slot: "choice-card-indicator",
  static: { "aria-hidden": "true" },
});
