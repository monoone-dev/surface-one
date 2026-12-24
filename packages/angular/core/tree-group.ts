// The one Tab stop and the keys of a tree over rows a framework renders by itself, on
// UI SDK (`createRovingFocus`): `[soneTree]` and the Vue and React `SoneTree` share it.
// Angular-free: the private core re-exports it for the twins. On the server
// rows may join, but the group settles no Tab stop: that is the browser's.
import { createRovingFocus } from "@ui-sdk/core";

import { createTypeaheadBuffer } from "./list-navigation";
import type { RovingGroupKeyEvent } from "./roving-group";
import { createStopStore } from "./roving-store";
import {
  TREE_EDITABLE_SELECTOR,
  treeKeydown,
  treeTabStop,
  type SoneTreeNavItem,
} from "./tree-navigation";

/** What the group needs of a row besides its keys. */
export interface TreeGroupRow extends SoneTreeNavItem {
  selected(): boolean;
}

export interface TreeGroupKeyEvent extends RovingGroupKeyEvent {
  readonly target: EventTarget | null;
  readonly defaultPrevented: boolean;
}

export interface TreeGroup<T extends TreeGroupRow> {
  /**
   * Adds a row; returns the function that removes it. `element` may answer `null` until the
   * row renders, or another element later: the group catches up on the next `sync` or event.
   */
  add(row: T, element: () => HTMLElement | null): () => void;
  /** The rows on the page, in document order. */
  rows(): T[];
  /** The row with the Tab stop, `null` until the group has settled one. */
  stop(): T | null;
  /** Calls `listener` when the Tab stop moves; returns the function that stops it. */
  subscribe(listener: () => void): () => void;
  /** Settles the rows and the Tab stop now, after a render or a selection change. */
  sync(): void;
  /** Moves focus to a row and makes it the Tab stop. */
  focus(row: T): void;
  /** Focus landed in the tree: the innermost row holding `target` takes the Tab stop. */
  focused(target: EventTarget | null): void;
  /**
   * A key pressed in the tree (see `treeKeydown`; → and ← swap in right-to-left layouts).
   * Keys typed into a field, or meant for a control with its own popup (a row menu), stay
   * theirs.
   */
  keyDown(event: TreeGroupKeyEvent): void;
}

const MIRRORED: Readonly<Record<string, string>> = {
  ArrowLeft: "ArrowRight",
  ArrowRight: "ArrowLeft",
};

interface Member<T> {
  readonly row: T;
  readonly read: () => HTMLElement | null;
  element: HTMLElement | null;
  leave?: () => void;
}

/** The row to render as the Tab stop: the group's, else the selected one, else the first. */
export function treeRowStop<T extends TreeGroupRow>(
  rows: readonly T[],
  stop: T | null,
): T | null {
  return treeTabStop(rows, stop, (row) => row.selected());
}

/** The Tab stop goes to the row focused last, else the selected one, else the first. */
export function createTreeGroup<T extends TreeGroupRow>(): TreeGroup<T> {
  const store = createStopStore();
  const typeahead = createTypeaheadBuffer();
  const members = new Map<string, Member<T>>();
  const keys = new Map<T, string>();
  let count = 0;
  /** The row the last key moved to, if it moved. */
  let landed: T | undefined;

  const rowOf = (key: string | null): T | undefined =>
    key === null ? undefined : members.get(key)?.row;

  const roving = createRovingFocus(
    // Nothing to stop: the group listens to its own store, and each row's cleanup drops
    // what was put on its element.
    { store, onDestroy: () => undefined },
    {
      slot: "row",
      key: "stop",
      preferred: ({ key }) => !!rowOf(key)?.selected(),
      move(event, { from, items, rtl }) {
        const rows = items.flatMap(({ key }) => rowOf(key) ?? []);
        const { handled, next } = treeKeydown(
          {
            key: (rtl && MIRRORED[event.key]) || event.key,
            altKey: event.altKey,
            ctrlKey: event.ctrlKey,
            metaKey: event.metaKey,
          },
          rows,
          items.findIndex(({ key }) => key === from.key),
          typeahead,
        );
        landed = next;
        if (!handled) return undefined;
        // The row itself: the key is used up, focus stays.
        return (next && keys.get(next)) ?? from.key;
      },
    },
  );

  /** Puts a row on the element it has now. */
  const place = (key: string, member: Member<T>): void => {
    // A row's `element` may need the DOM: the server never asks for it.
    if (typeof document === "undefined") return;
    const element = member.read();
    if (element === member.element) return;
    member.leave?.();
    member.element = element;
    member.leave = element
      ? roving.bind(element, { key, props: {} })
      : undefined;
  };
  const settle = (): void => {
    for (const [key, member] of members) place(key, member);
  };

  /** The innermost row holding the target. */
  const keyAt = (target: EventTarget | null): string | null => {
    if (!(target instanceof Node)) return null;
    settle();
    let best: string | null = null;
    let holder: HTMLElement | null = null;
    for (const [key, { element }] of members) {
      if (element?.contains(target) && (!holder || holder.contains(element))) {
        best = key;
        holder = element;
      }
    }
    return best;
  };

  return {
    add(row, element) {
      const key = String(count++);
      const member: Member<T> = { row, read: element, element: null };
      members.set(key, member);
      keys.set(row, key);
      place(key, member);
      return () => {
        member.leave?.();
        members.delete(key);
        if (keys.get(row) === key) keys.delete(row);
      };
    },
    rows: () => roving.items().flatMap(({ key }) => rowOf(key) ?? []),
    stop: () => rowOf(store.get().stop) ?? null,
    subscribe: (listener) => store.subscribe(listener),
    sync() {
      settle();
      roving.check();
    },
    focus(row) {
      settle();
      const key = keys.get(row);
      if (key !== undefined) roving.focus(key);
    },
    focused(target) {
      const key = keyAt(target);
      if (key !== null) roving.remember(key);
    },
    keyDown(event) {
      const { target } = event;
      if (
        event.ctrlKey ||
        event.metaKey ||
        !(target instanceof Element) ||
        target.closest(TREE_EDITABLE_SELECTOR) ||
        target.closest("[aria-haspopup]")
      )
        return;
      const key = keyAt(target);
      if (key === null) return;
      const { row, element } = members.get(key)!;
      if (!element) return;
      landed = undefined;
      roving.keydown(event as unknown as KeyboardEvent, element);
      // Home on the first row, pressed on one of its buttons: focus goes to the row.
      if (landed === row) element.focus();
    },
  };
}
