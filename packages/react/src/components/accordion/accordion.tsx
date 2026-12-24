"use client";

import {
  createContext,
  useContext,
  useId,
  useMemo,
  type ElementType,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from "react";
import { usePart, usePrimitive } from "@ui-sdk/react/primitive";

import type { AccordionType, AccordionValue } from "@surface-one/core";
import {
  accordionPrimitive,
  type AccordionPartProps,
} from "@surface-one/core/accordion-primitive";

import { cx, definePart, type PolymorphicProps } from "../../utils/part";
import { renderPart } from "../../utils/ui-sdk";
import { SoneIcon } from "../icon/icon";

export type { AccordionType, AccordionValue };

const ACCORDION = createContext(false);
const ITEM = createContext<AccordionPartProps | null>(null);

function useItem(part: string): AccordionPartProps {
  const item = useContext(ITEM);
  if (!item) throw new Error(`${part} needs a SoneAccordionItem`);
  return item;
}

export interface SoneAccordionOwnProps {
  /** The open item values, controlled with `onValueChange` (the Vue `v-model`). */
  readonly value?: AccordionValue;
  readonly defaultValue?: AccordionValue;
  readonly onValueChange?: (value: AccordionValue) => void;
  /** `single`: one item open at a time; `multiple`: any number. */
  readonly type?: AccordionType;
  /** A `single` accordion lets its open item close again. */
  readonly collapsible?: boolean;
  readonly disabled?: boolean;
}

/**
 * `[soneAccordion]` — headed sections that show and hide their content (WAI-ARIA
 * Accordion). `type`, `collapsible`, `value` / `defaultValue` / `onValueChange`.
 */
export function SoneAccordion<E extends ElementType = "div">({
  as,
  value,
  defaultValue = null,
  onValueChange,
  type = "single",
  collapsible = false,
  disabled = false,
  className,
  ...rest
}: PolymorphicProps<E, SoneAccordionOwnProps>): ReactElement {
  const accordion = usePrimitive(accordionPrimitive, {
    ...(value === undefined ? { defaultValue } : { value }),
    onValueChange: (next) => onValueChange?.(next),
    type,
    collapsible,
    disabled,
  });
  return (
    <ACCORDION.Provider value={true}>
      {usePart(
        accordion,
        "root",
        {},
        renderPart(as ?? "div", cx("accordion", className), rest),
      )}
    </ACCORDION.Provider>
  );
}

export interface SoneAccordionItemOwnProps {
  /** Names the item in the accordion's value; unique by default. */
  readonly value?: string;
  readonly disabled?: boolean;
}

/** `[soneAccordionItem]` — one section: a trigger and its content. */
export function SoneAccordionItem<E extends ElementType = "div">({
  as,
  value: valueProp,
  disabled = false,
  className,
  ...rest
}: PolymorphicProps<E, SoneAccordionItemOwnProps>): ReactElement {
  if (!useContext(ACCORDION))
    throw new Error("SoneAccordionItem needs a SoneAccordion");
  const uid = `sone-accordion-item-${useId()}`;
  const value = valueProp ?? uid;
  const item = useMemo(() => ({ value, disabled }), [value, disabled]);
  return (
    <ITEM.Provider value={item}>
      {usePart(
        accordionPrimitive,
        "item",
        item,
        renderPart(as ?? "div", cx("accordion-item", className), rest),
      )}
    </ITEM.Provider>
  );
}

export interface SoneAccordionTriggerProps extends HTMLAttributes<HTMLElement> {
  /** The heading level of the trigger (`aria-level`). */
  readonly level?: number;
  /** Replaces the chevron (the Vue `#icon` slot): a `SoneAccordionIcon`. */
  readonly icon?: ReactNode;
  readonly children?: ReactNode;
  readonly ref?: Ref<HTMLElement>;
}

/**
 * `<sone-accordion-trigger>` — the item's heading (`level`) with the button that opens
 * and closes it.
 */
export function SoneAccordionTrigger({
  level = 3,
  icon,
  children,
  className,
  ...rest
}: SoneAccordionTriggerProps): ReactElement | null {
  const item = useItem("SoneAccordionTrigger");
  const button = usePart(
    accordionPrimitive,
    "trigger",
    item,
    {
      className: "accordion-trigger",
      children: (
        <>
          <span className="accordion-trigger-label">{children}</span>
          {icon ?? (
            <span
              className="accordion-icon"
              data-slot="accordion-trigger-icon"
              aria-hidden="true"
            >
              <SoneIcon icon="chevron-down" />
            </span>
          )}
        </>
      ),
    },
    "button",
  );
  return usePart(
    accordionPrimitive,
    "header",
    { ...item, level },
    renderPart("sone-accordion-trigger", cx("accordion-header", className), {
      ...rest,
      children: button,
    }),
  );
}

/** `[soneAccordionContent]` — the region the trigger shows, hidden while closed. */
export function SoneAccordionContent<E extends ElementType = "div">({
  as,
  className,
  ...rest
}: PolymorphicProps<E>): ReactElement | null {
  const item = useItem("SoneAccordionContent");
  // The trigger points at the content by the id the accordion makes.
  const { id: _id, ...props } = rest as { id?: string };
  return usePart(
    accordionPrimitive,
    "content",
    item,
    renderPart(as ?? "div", cx("accordion-content", className), props),
  );
}

/** `[soneAccordionIcon]` — your own icon in place of the chevron (the trigger's `icon`). */
export const SoneAccordionIcon = definePart({
  name: "SoneAccordionIcon",
  tag: "span",
  className: "accordion-icon",
  slot: "accordion-trigger-icon",
  static: { "aria-hidden": "true" },
});
