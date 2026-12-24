import {
  computed,
  defineComponent,
  h,
  inject,
  onMounted,
  provide,
  useId,
  withDirectives,
  type InjectionKey,
  type PropType,
} from "vue";
import { usePrimitive, type PrimitiveHandle } from "@ui-sdk/vue/primitive";

import {
  dockPrimitive,
  type DockPrimitive,
} from "@surface-one/core/dock-primitive";

import { useSoneMessages } from "../../composables/messages";
import {
  vSoneTooltip,
  type TooltipAlign,
  type TooltipSide,
} from "../../directives/tooltip";
import { definePart, flag } from "../../utils/part";
import { partAttrs } from "../../utils/ui-sdk";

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

/** What a dock item reads from the dock it sits in (the Angular `SONE_DOCK`). */
interface SoneDockContext {
  readonly orientation: () => "horizontal" | "vertical";
  readonly tooltipSide: () => TooltipSide;
  /** The UI SDK instance the tools render from. */
  readonly dock: PrimitiveHandle<DockPrimitive>;
}

const SONE_DOCK: InjectionKey<SoneDockContext> = Symbol("SoneDock");

/**
 * `<sone-dock>` — a toolbar of drawing tools docked to one edge of a canvas.
 * `position` picks the edge (and with it the direction: a row on top or bottom, a
 * column on the sides); `floating` (the default) pins it inside the nearest
 * positioned ancestor. A WAI-ARIA toolbar: one Tab stop, arrow keys along its
 * direction, Home / End.
 */
export const SoneDock = defineComponent({
  name: "SoneDock",
  props: {
    /** The edge it docks to. */
    position: { type: String as PropType<DockPosition>, default: "bottom" },
    /** Where along that edge: centred, or at its start or end. */
    align: { type: String as PropType<DockAlign>, default: "center" },
    size: { type: String as PropType<DockSize>, default: "default" },
    /** Pin to the edge of the nearest positioned ancestor (`position: relative`). */
    floating: { type: Boolean, default: true },
    ariaLabel: { type: String as PropType<string | null>, default: null },
  },
  setup(props, { slots }) {
    const messages = useSoneMessages();
    const orientation = computed<"horizontal" | "vertical">(() =>
      props.position === "left" || props.position === "right"
        ? "vertical"
        : "horizontal",
    );

    const dock = usePrimitive(dockPrimitive, () => ({
      orientation: orientation.value,
    }));
    // The server renders the first tool as the Tab stop; the active one takes it at once.
    onMounted(() => dock.api.roving.check());
    provide(SONE_DOCK, {
      orientation: () => orientation.value,
      tooltipSide: () => TOOLTIP_SIDE[props.position],
      dock,
    });

    return () =>
      h(
        "sone-dock",
        partAttrs(
          dock,
          "root",
          {},
          {
            "aria-label": props.ariaLabel ?? messages.value.dockLabel,
            "aria-orientation": orientation.value,
            "data-position": props.position,
            "data-align": props.align,
            "data-orientation": orientation.value,
            "data-size": props.size,
            "data-floating": flag(props.floating),
          },
        ),
        slots.default?.(),
      );
  },
});

/**
 * `button[soneDockItem]` — one tool of a dock: an icon button named by `label`,
 * which is also its tooltip (with the `shortcut`, if any). `active` makes it a
 * toggle (`aria-pressed`): the current drawing tool. Leave it unset for a plain
 * action (zoom, undo).
 */
export const SoneDockItem = defineComponent({
  name: "SoneDockItem",
  props: {
    /** The accessible name and the tooltip. */
    label: { type: String, required: true },
    /** A key that picks the tool (`V`, `Shift+R`) — shown in the tooltip, announced as `aria-keyshortcuts`. */
    shortcut: { type: String as PropType<string | null>, default: null },
    /** `true` / `false`: a toggle; unset: a plain button. */
    active: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
    disabled: { type: Boolean, default: false },
    tooltipDisabled: { type: Boolean, default: false },
    tooltipAlign: {
      type: String as PropType<TooltipAlign>,
      default: "center",
    },
  },
  setup(props, { slots }) {
    const context = inject(SONE_DOCK, null);
    const dock =
      context?.dock ??
      usePrimitive(dockPrimitive, () => ({ standalone: true }));
    const value = useId();

    const tooltip = computed(() =>
      props.shortcut ? `${props.label} (${props.shortcut})` : props.label,
    );

    return () =>
      withDirectives(
        h(
          "button",
          partAttrs(
            dock,
            "item",
            { value, active: props.active, disabled: props.disabled },
            {
              class: "dock-item",
              "aria-label": props.label,
              "aria-keyshortcuts": props.shortcut ?? undefined,
              "data-tooltip": tooltip.value,
            },
          ),
          slots.default?.(),
        ),
        [
          [
            vSoneTooltip,
            {
              text: tooltip.value,
              side: context?.tooltipSide() ?? "bottom",
              align: props.tooltipAlign,
              disabled: props.tooltipDisabled,
            },
          ],
        ],
      );
  },
});

/** `[soneDockGroup]` — a labelled run of related tools (`role="group"`). */
export const SoneDockGroup = definePart({
  name: "SoneDockGroup",
  tag: "div",
  className: "dock-group",
  slot: "dock-group",
  static: { role: "group" },
  props: {
    label: { type: String as PropType<string | null>, default: null },
  },
  attrs: (p) => ({ "aria-label": p.label ?? undefined }),
});

/** `[soneDockSeparator]` — a rule between groups of tools, across the dock's direction. */
export const SoneDockSeparator = defineComponent({
  name: "SoneDockSeparator",
  setup() {
    const dock = inject(SONE_DOCK, null);
    return () =>
      h("div", {
        class: "dock-separator",
        "data-slot": "dock-separator",
        role: "separator",
        "aria-orientation":
          dock?.orientation() === "vertical" ? "horizontal" : "vertical",
      });
  },
});
