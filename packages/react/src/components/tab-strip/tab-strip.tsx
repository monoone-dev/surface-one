"use client";

import {
  createElement,
  useMemo,
  type ComponentPropsWithRef,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import { usePart, usePrimitive } from "@ui-sdk/react/primitive";

import {
  tabStripPanelId,
  tabStripTabId,
  tabStripTabIndex,
  type TabStripTab,
} from "@surface-one/core";
import { useControllable } from "@surface-one/core/react/controllable";
import { tabStripPrimitive } from "@surface-one/core/tab-strip-primitive";

import { useSoneMessages } from "../../context/messages";
import { renderPart, type PartOwner } from "../../utils/ui-sdk";
import { SoneIcon } from "../icon/icon";

export type { TabStripStatus, TabStripTab } from "@surface-one/core";

/** Content after the tabs, pushed to the end of the strip (a search, an account). */
export function SoneTabStripTrailing({
  className,
  ...rest
}: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      {...rest}
      className={
        className ? `tab-strip-trailing ${className}` : "tab-strip-trailing"
      }
      data-slot="tab-strip-trailing"
    />
  );
}

export interface SoneTabStripProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "onSelect"
> {
  readonly tabs?: readonly TabStripTab[];
  /** The selected tab's id (controlled), with `onActiveChange`; or `defaultActive`. */
  readonly active?: string | null;
  readonly defaultActive?: string | null;
  readonly onActiveChange?: (id: string) => void;
  /** Names the tab list (default: the "Tabs" message). */
  readonly ariaLabel?: string | null;
  /** Gives every tab a close button (and Delete / ⌘W); `onClose` removes the tab. */
  readonly closable?: boolean;
  /** Shows the "New tab" button; `onAdd` opens one. */
  readonly addable?: boolean;
  /** The id prefix the panels use, so each tab can point at its panel. */
  readonly panelIdPrefix?: string;
  readonly onClose?: (id: string) => void;
  readonly onAdd?: () => void;
  /** Content after the tabs (or a `SoneTabStripTrailing` child). */
  readonly trailing?: ReactNode;
}

/** A tab's button: its role, state, Tab stop and keys come from the strip's UI SDK instance. */
function TabStripTrigger({
  owner,
  value,
  selected,
  first,
  ...rest
}: ComponentPropsWithRef<"button"> & {
  readonly owner: PartOwner<typeof tabStripPrimitive>;
  readonly value: string;
  readonly selected: boolean;
  /** The Tab stop in server HTML. */
  readonly first: boolean;
}): ReactElement | null {
  const tab = useMemo(
    () => ({ value, selected, first }),
    [value, selected, first],
  );
  return usePart(
    owner,
    "trigger",
    tab,
    renderPart("button", "tab-strip-trigger", rest),
  );
}

/**
 * `<sone-tab-strip>` — document tabs for a desktop window (the WAI-ARIA Tabs pattern):
 * `active` / `defaultActive` / `onActiveChange` hold the selected tab's id. `closable`
 * gives every tab a close button (and Delete / ⌘W), `addable` a "New tab" button;
 * `onClose` and `onAdd` report them. ←/→, Home and End move between tabs.
 */
export function SoneTabStrip({
  tabs = [],
  active: activeProp,
  defaultActive = null,
  onActiveChange,
  ariaLabel = null,
  closable = false,
  addable = false,
  panelIdPrefix = "tab-panel",
  onClose,
  onAdd,
  trailing,
  children,
  ...rest
}: SoneTabStripProps): ReactElement {
  const messages = useSoneMessages();
  const [active, setActive] = useControllable<string | null>(
    activeProp,
    defaultActive,
    onActiveChange as ((id: string | null) => void) | undefined,
  );
  const strip = usePrimitive(tabStripPrimitive, { closable, onClose });

  return createElement(
    "sone-tab-strip",
    { "data-slot": "tab-strip", ...rest },
    <div
      className="tab-strip-tabs"
      data-slot="tab-strip-list"
      role="tablist"
      aria-label={ariaLabel ?? messages.tabStripLabel}
    >
      {tabs.map((tab, i) => {
        const selected = tab.id === active;
        return (
          <div
            key={tab.id}
            className="tab-strip-tab"
            data-slot="tab-strip-tab"
            role="presentation"
            data-selected={selected ? "" : undefined}
          >
            <TabStripTrigger
              owner={strip}
              value={tab.id}
              selected={selected}
              first={tabStripTabIndex(tabs, active, i) === 0}
              id={tabStripTabId(panelIdPrefix, tab.id)}
              aria-controls={tabStripPanelId(panelIdPrefix, tab.id)}
              onClick={() => setActive(tab.id)}
            >
              <span className="tab-strip-label">{tab.label}</span>
              {tab.note ? (
                <span
                  className="tab-strip-note"
                  data-status={tab.status ?? undefined}
                >
                  {tab.note}
                </span>
              ) : null}
              {tab.status ? (
                <span className="tab-strip-status" data-status={tab.status}>
                  <span className="sr-only">
                    {messages.tabStripStatus(tab.status)}
                  </span>
                </span>
              ) : null}
            </TabStripTrigger>
            {closable ? (
              <button
                type="button"
                className="tab-strip-close"
                data-slot="tab-strip-close"
                tabIndex={-1}
                aria-hidden="true"
                aria-label={messages.tabStripClose(tab.label)}
                onClick={() => onClose?.(tab.id)}
              >
                <SoneIcon icon="close" />
              </button>
            ) : null}
          </div>
        );
      })}
    </div>,
    addable ? (
      <button
        className="btn tab-strip-add"
        data-slot="button"
        data-variant="ghost"
        data-size="icon-sm"
        type="button"
        aria-label={messages.tabStripAdd}
        title={messages.tabStripAdd}
        onClick={() => onAdd?.()}
      >
        <SoneIcon icon="plus" />
      </button>
    ) : null,
    <span className="tab-strip-spacer" />,
    trailing,
    children,
  );
}
