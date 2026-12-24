/**
 * The tab strip's tab behaviour (one Tab stop, arrow keys that move AND select, Delete /
 * ⌘W that close) and state attributes, defined once on UI SDK (`@ui-sdk/core`) and rendered
 * by the Angular, Vue and React components through their UI SDK adapters. Angular-free: the
 * twins bundle it through the private core package. Not part of the entry point.
 */
import {
  createRovingFocus,
  definePrimitive,
  type PrimitiveContext,
  type PrimitiveOptions,
} from "@ui-sdk/core";

export type TabStripPrimitiveOptions = {
  /** Delete, or ⌘W / Ctrl+W, closes the focused tab. */
  closable?: boolean;
  /** A key asked to close this tab: the owner removes it. */
  onClose?: (tab: string) => void;
} & PrimitiveOptions;

export interface TabStripPrimitiveState {
  closable: boolean;
  /** The tab with the Tab stop. */
  stop: string | null;
}

export type TabStripTriggerProps = {
  /** The tab's id. */
  value: string;
  selected?: boolean;
  /** The Tab stop while rendering on the server: the selected tab, else the first. */
  first?: boolean;
};

const isCloseKey = (event: KeyboardEvent): boolean =>
  event.key === "Delete" ||
  (event.key.toLowerCase() === "w" && (event.metaKey || event.ctrlKey));

function tabStripApi(
  context: PrimitiveContext<
    TabStripPrimitiveOptions,
    TabStripPrimitiveState,
    string
  >,
) {
  /** The selected tab, else the first. */
  const roving = createRovingFocus<
    TabStripPrimitiveState,
    TabStripTriggerProps
  >(context, {
    slot: "trigger",
    key: "stop",
    orientation: () => "horizontal",
    loop: () => true,
    remember: false,
    preferred: ({ props }) => !!props.selected,
    claims: (_state, { props }) => !!props.first,
  });
  return {
    roving,
    /** Asks the owner to close a tab; its neighbour (the next, else the previous) takes the focus. */
    close(tab: string, el: HTMLElement): void {
      const items = roving.items();
      const at = items.findIndex(({ key }) => key === tab);
      const next = items[at + 1] ?? items[at - 1];
      context.options().onClose?.(tab);
      if (!next) return;
      // Once the owner has rendered without the tab, unless it moved the focus itself: a
      // "Save changes?" dialog keeps it.
      requestAnimationFrame(() => {
        const doc = next.el.ownerDocument;
        const active = doc.activeElement;
        if (!active || active === doc.body || active === el)
          roving.focus(next.key);
      });
    },
    triggerElement: (tab: string) => context.element("trigger", tab),
  };
}

const definition = /* @__PURE__ */ definePrimitive({
  // Names the part too: `data-slot="tab-strip-trigger"`.
  name: "tab-strip",
  options: { closable: "boolean", onClose: "callback" },
  state: (_options: TabStripPrimitiveOptions): TabStripPrimitiveState => ({
    closable: false,
    stop: null,
  }),
  sync: (options) => ({ closable: options.closable ?? false }),
  api: tabStripApi,
  slots: (slot) => ({
    trigger: slot<TabStripTriggerProps>({
      props: { value: "string", selected: "boolean", first: "boolean" },
      attrs: (state, part) => ({
        type: "button",
        role: "tab",
        "aria-selected": String(!!part.props.selected),
        tabindex: part.api.roving.tabIndex(state, part),
      }),
      on: {
        keydown(event, { api, el, props, store }) {
          if (!el || event.defaultPrevented) return;
          if (store.get().closable && isCloseKey(event)) {
            event.preventDefault();
            api.close(props.value, el);
            return;
          }
          // Selection follows focus, by the tab's own click.
          const moved = api.roving.keydown(event, el);
          if (moved) api.triggerElement(moved.key)?.click();
        },
      },
      bind: (el, part) => part.api.roving.bind(el, part),
    }),
  }),
});

type Definition = typeof definition;
/** Named, so the published declarations point at it instead of spelling it out at every use. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- an alias would be spelled out again
export interface TabStripPrimitive extends Definition {}

export const tabStripPrimitive: TabStripPrimitive = definition;
