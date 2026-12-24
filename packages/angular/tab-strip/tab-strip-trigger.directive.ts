import { Directive, InjectionToken, inject, input } from "@angular/core";
import { usePart, type PrimitiveHandle } from "@ui-sdk/angular/primitive";

import type { TabStripPrimitive } from "./tab-strip.primitive";

// Not part of the entry point: only the strip's own template uses it.

/** The UI SDK instance of the strip a tab sits in. */
export const TAB_STRIP = new InjectionToken<PrimitiveHandle<TabStripPrimitive>>(
  "SoneTabStrip",
);

/**
 * A tab's button in the strip's own template: its role, state, Tab stop and keys.
 *
 * @internal
 */
@Directive({ selector: "button[soneTabStripTrigger]" })
export class SoneTabStripTriggerDirective {
  /** The tab's id. */
  readonly tab = input.required<string>({ alias: "soneTabStripTrigger" });
  readonly selected = input(false);
  /** The Tab stop in server HTML. */
  readonly first = input(false);

  constructor() {
    usePart(inject(TAB_STRIP), "trigger", () => ({
      value: this.tab(),
      selected: this.selected(),
      first: this.first(),
    }));
  }
}
