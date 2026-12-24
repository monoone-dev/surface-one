import { InjectionToken, type Signal } from "@angular/core";
import type { PrimitiveHandle } from "@ui-sdk/angular/primitive";

import type { DockPrimitive } from "./dock.primitive";

export type DockPosition = "top" | "bottom" | "left" | "right";
export type DockAlign = "start" | "center" | "end";
export type DockSize = "sm" | "default";

/** What a dock item reads from the dock it sits in. */
export interface SoneDockContext {
  readonly orientation: Signal<"horizontal" | "vertical">;
  /** @internal The UI SDK instance that holds the Tab stop. */
  readonly handle: PrimitiveHandle<DockPrimitive>;
  /** @internal The tool with the Tab stop in server HTML. */
  readonly first: Signal<unknown>;
}

export const SONE_DOCK = new InjectionToken<SoneDockContext>("SONE_DOCK");
