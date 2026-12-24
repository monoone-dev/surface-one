// Where a roving group without a primitive keeps its Tab stop. Shared by ./roving-group and
// ./tree-group; not part of the entry point.
import type { createRovingFocus } from "@ui-sdk/core";

export type RovingState = { stop: string | null };
type RovingContext = Parameters<typeof createRovingFocus<RovingState>>[0];

/** The state `createRovingFocus` keeps its Tab stop in, without a primitive around it. */
export function createStopStore(): RovingContext["store"] {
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
