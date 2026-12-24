// One Tab stop over elements a framework renders by itself, on UI SDK
// (`createRovingFocus`): the menubar and the graph toolbar of all three frameworks.
// Angular-free: the private core re-exports it for the Vue and React twins. Browser-only.
import { createRovingFocus, type RovingFocusOptions } from "@ui-sdk/core";

/** The fields of a DOM or React keyboard event the group reads. */
export interface RovingGroupKeyEvent {
  readonly key: string;
  readonly altKey?: boolean;
  readonly ctrlKey?: boolean;
  readonly metaKey?: boolean;
  preventDefault(): void;
}

export interface RovingGroup {
  /** Adds an element; returns the function that removes it. */
  add(element: HTMLElement): () => void;
  /** Makes `elements` the whole group: adds the new ones, removes the gone ones. */
  set(elements: readonly HTMLElement[]): void;
  /** Puts `tabindex="0"` on the Tab stop and `-1` on the rest, now. */
  sync(): void;
  /** The elements that can take focus, in document order. */
  elements(): HTMLElement[];
  /** Makes an element the Tab stop. */
  remember(element: HTMLElement): void;
  /** Focuses an element and makes it the Tab stop. */
  focus(element: HTMLElement): void;
  /**
   * A key on an element of the group: the arrows (wrapping, mirrored in right-to-left
   * layouts), Home and End move focus. The element that has it now, or `null` when the
   * key is not the group's (one pressed with Alt, Ctrl or Cmd never is).
   */
  keyDown(event: RovingGroupKeyEvent, element: HTMLElement): HTMLElement | null;
}

type RovingState = { stop: string | null };
type RovingContext = Parameters<typeof createRovingFocus<RovingState>>[0];

/** An element that takes no focus: a disabled button, or one marked `aria-disabled`. */
export const isRovingDisabled = (element: Element): boolean =>
  element.matches(":disabled") ||
  element.getAttribute("aria-disabled") === "true";

/** The state `createRovingFocus` keeps its Tab stop in, without a primitive around it. */
function createStopStore(): RovingContext["store"] {
  let state: RovingState = { stop: null };
  const listeners = new Set<() => void>();
  const store = {
    get: () => state,
    set(patch: Partial<RovingState>): void {
      const next = { ...state, ...patch };
      if (next.stop === state.stop) return;
      state = next;
      for (const listener of [...listeners]) listener();
    },
    subscribe(listener: () => void): () => void {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
  return store as unknown as RovingContext["store"];
}

/** A roving group (WAI-ARIA toolbar, menubar): the element focused last holds the one Tab stop. */
export function createRovingGroup(
  orientation: ReturnType<
    NonNullable<RovingFocusOptions<RovingState>["orientation"]>
  >,
): RovingGroup {
  const store = createStopStore();
  const members = new Map<HTMLElement, { key: string; leave: () => void }>();
  const byKey = new Map<string, HTMLElement>();
  let count = 0;

  const roving = createRovingFocus<RovingState>(
    // Nothing to stop: the group listens to its own store, and each element's cleanup
    // drops what was put on the element.
    { store, onDestroy: () => undefined },
    {
      slot: "item",
      key: "stop",
      orientation: () => orientation,
      loop: () => true,
      focusable: ({ key }) => {
        const element = byKey.get(key);
        return !!element && !isRovingDisabled(element);
      },
    },
  );

  const render = (): void => {
    const { stop } = store.get();
    for (const [element, { key }] of members) {
      const tabindex = key === stop ? "0" : "-1";
      if (element.getAttribute("tabindex") !== tabindex)
        element.setAttribute("tabindex", tabindex);
    }
  };
  store.subscribe(render);

  const sync = (): void => {
    roving.check();
    render();
  };
  const join = (element: HTMLElement): void => {
    if (members.has(element)) return;
    const key = String(count++);
    byKey.set(key, element);
    members.set(element, {
      key,
      leave: roving.bind(element, { key, props: {} }),
    });
  };
  const leave = (element: HTMLElement): void => {
    const member = members.get(element);
    if (!member) return;
    member.leave();
    members.delete(element);
    byKey.delete(member.key);
  };

  return {
    add(element) {
      join(element);
      sync();
      return () => {
        leave(element);
        sync();
      };
    },
    set(elements) {
      for (const element of [...members.keys()])
        if (!elements.includes(element)) leave(element);
      for (const element of elements) join(element);
      sync();
    },
    sync,
    elements: () => roving.items().map(({ el }) => el),
    remember(element) {
      const member = members.get(element);
      if (member) roving.remember(member.key);
    },
    focus(element) {
      const member = members.get(element);
      if (member) roving.focus(member.key);
    },
    keyDown(event, element) {
      const moved = roving.keydown(event as KeyboardEvent, element);
      return (moved && byKey.get(moved.key)) ?? null;
    },
  };
}
