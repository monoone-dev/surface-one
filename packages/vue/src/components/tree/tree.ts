import {
  computed,
  defineComponent,
  inject,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  shallowRef,
  watch,
  type ComputedRef,
  type InjectionKey,
  type Ref,
} from "vue";

import {
  createTreeGroup,
  treeRowStop,
  type SoneTreeNavItem,
} from "@surface-one/core";

import { useModel } from "../../utils/model";
import { asProp, renderAs, toElement } from "../../utils/part";

/** One row of a `SoneTree`: what the tree needs to move focus and expand / collapse it. */
export interface SoneTreeItemRef extends SoneTreeNavItem {
  element(): HTMLElement | null;
  selected(): boolean;
}

interface TreeContext {
  register(item: SoneTreeItemRef): () => void;
  /** The one row that carries `tabindex="0"` (roving tabindex). */
  readonly tabStop: ComputedRef<SoneTreeItemRef | null>;
  /** The rows have mounted (before that, as on the server, the selected row is the Tab stop). */
  readonly mounted: Ref<boolean>;
}

const TREE: InjectionKey<TreeContext> = Symbol("SoneTree");

/** The enclosing tree (`null` outside one). */
export function useSoneTree(): TreeContext | null {
  return inject(TREE, null);
}

/** `tabindex` of a row: the tree's Tab stop gets `0`, every other row `-1`. */
export function treeRowTabindex(
  tree: TreeContext | null,
  item: SoneTreeItemRef,
): "0" | "-1" {
  if (tree && !tree.mounted.value) return item.selected() ? "0" : "-1";
  return tree?.tabStop.value === item ? "0" : "-1";
}

/** Joins a row to the enclosing tree for as long as it is mounted. */
export function joinTree(
  tree: TreeContext | null,
  item: SoneTreeItemRef,
): void {
  if (!tree) return;
  let leave: (() => void) | undefined;
  onMounted(() => (leave = tree.register(item)));
  onBeforeUnmount(() => leave?.());
}

/**
 * `SoneTree` — the WAI-ARIA tree pattern over FLAT rows (`SoneTreeRow`, or any
 * element in a `SoneTreeItem`): `role="tree"`, one Tab stop (roving tabindex),
 * ↑ / ↓ move, → expands or enters the first child, ← collapses or goes to the
 * parent, Home / End, typeahead, Enter / Space activate and `*` expands every
 * sibling. Rows keep rendering only what is expanded; the tree reads their order
 * from the DOM and their level from `aria-level`. (Vue flushes the rows an expand
 * adds before the next key arrives, so no key is held as in Angular.)
 */
export const SoneTree = defineComponent({
  name: "SoneTree",
  props: asProp,
  setup(props, { slots, expose }) {
    /** The Tab stop and the keys, on UI SDK. */
    const group = createTreeGroup<SoneTreeItemRef>();
    const items = shallowRef<readonly SoneTreeItemRef[]>([]);
    const stop = shallowRef<SoneTreeItemRef | null>(null);
    const mounted = ref(false);
    onMounted(() => (mounted.value = true));
    onBeforeUnmount(group.subscribe(() => (stop.value = group.stop())));
    // The selected row takes the Tab stop until a row has had focus.
    watch(
      () => items.value.filter((item) => item.selected()),
      () => group.sync(),
      { flush: "post" },
    );

    const tabStop = computed(() =>
      // `items` is the trigger: the group knows their order.
      treeRowStop(items.value.length ? group.rows() : [], stop.value),
    );

    provide(TREE, {
      tabStop,
      mounted,
      register(item) {
        const element = item.element();
        const leave = element ? group.add(item, element) : undefined;
        items.value = [...items.value, item];
        return () => {
          leave?.();
          items.value = items.value.filter((i) => i !== item);
        };
      },
    });

    /** Moves focus to `item` (and makes it the Tab stop). */
    const focusItem = (item: SoneTreeItemRef): void => group.focus(item);
    expose({ focusItem });

    const onFocusin = (event: FocusEvent): void => group.focused(event.target);
    const onKeydown = (event: KeyboardEvent): void => group.keyDown(event);

    return () =>
      renderAs(
        props.as ?? "div",
        { role: "tree", "data-slot": "tree", onKeydown, onFocusin },
        slots,
      );
  },
});

/**
 * `SoneTreeItem` — makes any element a row of the enclosing `SoneTree` (for rows
 * that are not `SoneTreeRow`, such as a "View all" link): `role="treeitem"`,
 * `aria-level`, `aria-expanded`, `aria-selected` and the roving tabindex. Enter /
 * Space click it; → / ← update `v-model:expanded`.
 */
export const SoneTreeItem = defineComponent({
  name: "SoneTreeItem",
  props: {
    ...asProp,
    /** 1-based nesting level. */
    level: { type: Number, default: 1 },
    hasChildren: { type: Boolean, default: false },
    expanded: { type: Boolean, default: false },
    selected: { type: Boolean, default: false },
  },
  emits: { "update:expanded": (_value: boolean) => true },
  setup(props, { slots, emit }) {
    const tree = useSoneTree();
    const el = ref<unknown>(null);
    const expanded = useModel(
      () => props.expanded,
      (v) => emit("update:expanded", v),
    );
    const item: SoneTreeItemRef = {
      element: () => toElement(el.value),
      level: () => props.level,
      expandable: () => props.hasChildren,
      expanded: () => expanded.value,
      selected: () => props.selected,
      label: () => (toElement(el.value)?.textContent ?? "").trim(),
      expand: () => {
        if (props.hasChildren) expanded.set(true);
      },
      collapse: () => {
        if (props.hasChildren) expanded.set(false);
      },
      activate: () => toElement(el.value)?.click(),
    };
    joinTree(tree, item);
    return () =>
      renderAs(
        props.as ?? "div",
        {
          ref: el,
          role: "treeitem",
          "data-slot": "tree-item",
          "aria-level": props.level,
          "aria-expanded": props.hasChildren
            ? expanded.value
              ? "true"
              : "false"
            : undefined,
          "aria-selected": props.selected ? "true" : "false",
          tabindex: treeRowTabindex(tree, item),
        },
        slots,
      );
  },
});
