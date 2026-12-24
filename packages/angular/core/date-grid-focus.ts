// Moves focus over the days of a calendar in all three frameworks, on UI SDK
// (`createRovingFocus`): to a day on show at once, to a day of another month as soon as it
// renders, and never away from where the user put focus meanwhile. The calendar decides
// which day has the Tab stop and renders its `tabindex`. Angular-free: the private core
// re-exports this file for the Vue and React twins. Browser-only.
import { createRovingFocus } from "@ui-sdk/core";

import { createStopStore, type RovingState } from "./roving-store";

/** The fields of a DOM or React keyboard event the grid reads. */
export interface DateGridKeyEvent {
  readonly key: string;
  readonly altKey: boolean;
  readonly ctrlKey: boolean;
  readonly metaKey: boolean;
  readonly shiftKey: boolean;
  readonly target: EventTarget | null;
  preventDefault(): void;
}

export interface DateGridFocus {
  /** The days on show, each with its date in `data-iso`; call it after every render. */
  sync(root: HTMLElement | null | undefined): void;
  /**
   * A key in the grid whose Tab stop is `stop`: focuses the day `target` names and returns
   * its date, or `null` when the key is not the grid's (one pressed with Alt, Ctrl or Cmd
   * never is). `target` gets whether the grid is laid out right to left.
   */
  keyDown(
    event: DateGridKeyEvent,
    stop: string,
    target: (rtl: boolean) => string | null,
  ): string | null;
}

export function createDateGridFocus(): DateGridFocus {
  const days = new Map<HTMLElement, { iso: string; leave: () => void }>();
  let resolve: (rtl: boolean) => string | null = () => null;

  // A padding day may leave with its month the moment focus lands on it, so focus waits for
  // the month to change; one that has focus already (a press on it) can still be left.
  const canFocus = (iso: string): boolean => {
    const day = elementOf(iso);
    return (
      !!day &&
      !day.matches(":disabled") &&
      (!day.hasAttribute("data-outside") ||
        day === day.ownerDocument.activeElement)
    );
  };
  const roving = createRovingFocus<RovingState>(
    // Nothing to stop: each day's cleanup drops what was put on it.
    { store: createStopStore(), onDestroy: () => undefined },
    {
      slot: "day",
      key: "stop",
      focusable: ({ key }) => canFocus(key),
      move: (_event, { rtl }) => resolve(rtl) ?? undefined,
    },
  );

  function elementOf(iso: string): HTMLElement | undefined {
    for (const [day, entry] of days) if (entry.iso === iso) return day;
    return undefined;
  }

  return {
    sync(root) {
      const shown = new Set(root?.querySelectorAll<HTMLElement>("[data-iso]"));
      for (const [day, entry] of [...days]) {
        if (shown.has(day) && day.dataset["iso"] === entry.iso) continue;
        entry.leave();
        days.delete(day);
      }
      for (const day of shown) {
        const iso = day.dataset["iso"];
        if (!iso || days.has(day)) continue;
        days.set(day, {
          iso,
          leave: roving.bind(day, { key: iso, props: {} }),
        });
      }
    },
    keyDown(event, stop, target) {
      if (event.ctrlKey || event.metaKey) return null;
      const pressed = event.target as HTMLElement;
      const from = days.has(pressed) ? pressed : elementOf(stop);
      if (!from) return null;
      resolve = target;
      return roving.keydown(event as KeyboardEvent, from)?.key ?? null;
    },
  };
}
