"use client";

import {
  createContext,
  useContext,
  useId,
  useMemo,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
  type ReactElement,
} from "react";
import { usePart, usePrimitive } from "@ui-sdk/react/primitive";

import { dockPrimitive } from "@surface-one/core/dock-primitive";

import { useSoneMessages } from "../../context/messages";
import {
  useSoneTooltip,
  type TooltipAlign,
  type TooltipSide,
} from "../../tooltip/tooltip";
import { cx, definePart, flag } from "../../utils/part";
import { mergeRefs } from "../../utils/refs";
import { renderPart, type PartOwner } from "../../utils/ui-sdk";

export type DockPosition = "top" | "bottom" | "left" | "right";
export type DockAlign = "start" | "center" | "end";
export type DockSize = "sm" | "default";

/** Tooltips open towards the canvas, away from the edge the dock sits on. */
const TOOLTIP_SIDE: Record<DockPosition, TooltipSide> = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left",
};

/** What a dock item reads from the dock it sits in, next to its UI SDK instance. */
interface SoneDockContext {
  readonly orientation: "horizontal" | "vertical";
  readonly tooltipSide: TooltipSide;
}

const DockContext = createContext<SoneDockContext | null>(null);
const STANDALONE = { standalone: true };

export interface SoneDockProps extends HTMLAttributes<HTMLElement> {
  /** The edge it docks to. */
  readonly position?: DockPosition;
  /** Where along that edge: centred, or at its start or end. */
  readonly align?: DockAlign;
  readonly size?: DockSize;
  /** Pin to the edge of the nearest positioned ancestor (`position: relative`). Default `true`. */
  readonly floating?: boolean;
  readonly children?: ReactNode;
}

/**
 * `<sone-dock>` — a toolbar of drawing tools docked to one edge of a canvas.
 * `position` picks the edge (and with it the direction: a row on top or bottom, a
 * column on the sides); `floating` (the default) pins it inside the nearest
 * positioned ancestor. A WAI-ARIA toolbar: one Tab stop, arrow keys along its
 * direction, Home / End. Its accessible name defaults to the "Tools" message
 * (`aria-label` overrides it).
 */
export function SoneDock({
  position = "bottom",
  align = "center",
  size = "default",
  floating = true,
  ...rest
}: SoneDockProps): ReactElement {
  const m = useSoneMessages();
  const orientation =
    position === "left" || position === "right" ? "vertical" : "horizontal";
  const dock = usePrimitive(dockPrimitive, { orientation });
  const context = useMemo<SoneDockContext>(
    () => ({ orientation, tooltipSide: TOOLTIP_SIDE[position] }),
    [orientation, position],
  );
  return (
    <DockContext.Provider value={context}>
      {usePart(
        dock,
        "root",
        {},
        renderPart("sone-dock", rest.className, {
          "aria-label": m.dockLabel,
          "aria-orientation": orientation,
          "data-orientation": orientation,
          "data-position": position,
          "data-align": align,
          "data-size": size,
          "data-floating": flag(floating),
          ...rest,
        }),
      )}
    </DockContext.Provider>
  );
}

export interface SoneDockItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** The accessible name and the tooltip. */
  readonly label: string;
  /** A key that picks the tool (`V`, `Shift+R`) — shown in the tooltip, announced as `aria-keyshortcuts`. */
  readonly shortcut?: string | null;
  /** `true` / `false`: a toggle; unset: a plain button. */
  readonly active?: boolean;
  readonly tooltipDisabled?: boolean;
  readonly tooltipAlign?: TooltipAlign;
  readonly ref?: Ref<HTMLButtonElement>;
}

function DockItemPart({
  owner,
  label,
  shortcut = null,
  active,
  disabled = false,
  tooltipDisabled = false,
  tooltipAlign = "center",
  className,
  ref,
  ...rest
}: SoneDockItemProps & {
  readonly owner: PartOwner<typeof dockPrimitive>;
}): ReactElement | null {
  const dock = useContext(DockContext);
  const value = useId();
  const item = useMemo(
    () => ({ value, active, disabled }),
    [value, active, disabled],
  );
  const tooltip = shortcut ? `${label} (${shortcut})` : label;
  const tooltipRef = useSoneTooltip<HTMLButtonElement>({
    text: tooltip,
    side: dock?.tooltipSide ?? "bottom",
    align: tooltipAlign,
    disabled: tooltipDisabled,
  });
  const merged = useMemo(
    () => mergeRefs<HTMLButtonElement>(tooltipRef, ref),
    [tooltipRef, ref],
  );
  return usePart(
    owner,
    "item",
    item,
    renderPart("button", cx("dock-item", className), {
      "aria-label": label,
      "aria-keyshortcuts": shortcut ?? undefined,
      "data-tooltip": tooltip,
      ...rest,
      ref: merged,
    }),
  );
}

function LoneDockItem(props: SoneDockItemProps): ReactElement {
  const own = usePrimitive(dockPrimitive, STANDALONE);
  return <DockItemPart owner={own} {...props} />;
}

/**
 * `button[soneDockItem]` — one tool of a dock: an icon button named by `label`,
 * which is also its tooltip (with the `shortcut`, if any). `active` makes it a
 * toggle (`aria-pressed`): the current drawing tool. Leave it unset for a plain
 * action (zoom, undo).
 */
export function SoneDockItem(props: SoneDockItemProps): ReactElement {
  return useContext(DockContext) ? (
    <DockItemPart owner={dockPrimitive} {...props} />
  ) : (
    <LoneDockItem {...props} />
  );
}

/** `[soneDockGroup]` — a labelled run of related tools (`role="group"`). */
export const SoneDockGroup = definePart<"div", { label?: string | null }>({
  name: "SoneDockGroup",
  tag: "div",
  className: "dock-group",
  slot: "dock-group",
  static: { role: "group" },
  props: ["label"],
  attrs: (p) => ({ "aria-label": p.label ?? undefined }),
});

/** `[soneDockSeparator]` — a rule between groups of tools, across the dock's direction. */
export function SoneDockSeparator({
  className,
  ...rest
}: HTMLAttributes<HTMLDivElement>): ReactElement {
  const dock = useContext(DockContext);
  return (
    <div
      role="separator"
      aria-orientation={
        dock?.orientation === "vertical" ? "horizontal" : "vertical"
      }
      {...rest}
      className={cx("dock-separator", className)}
      data-slot="dock-separator"
    />
  );
}
