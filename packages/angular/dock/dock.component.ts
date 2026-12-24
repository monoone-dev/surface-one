import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  contentChildren,
  forwardRef,
  inject,
  input,
} from "@angular/core";
import {
  usePart,
  usePrimitive,
  type PrimitiveHandle,
} from "@ui-sdk/angular/primitive";
import {
  SONE_TOOLTIP_SIDE,
  type TooltipSide,
} from "@surface-one/angular/tooltip";

import { SoneDockItemDirective } from "./dock-item.directive";
import { dockPrimitive, type DockPrimitive } from "./dock.primitive";
import {
  SONE_DOCK,
  type DockAlign,
  type DockPosition,
  type DockSize,
  type SoneDockContext,
} from "./dock.tokens";

/** Tooltips open towards the canvas, away from the edge the dock sits on. */
const TOOLTIP_SIDE: Record<DockPosition, TooltipSide> = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left",
};

/**
 * A toolbar of drawing tools docked to one edge of a canvas — `position` picks
 * the edge (top, bottom, left, right) and with it the direction: a row on top
 * or bottom, a column on the sides. `floating` (the default) pins it inside the
 * nearest positioned ancestor; without it the dock sits in the flow.
 *
 * A WAI-ARIA toolbar: one Tab stop, arrow keys along its direction, Home / End.
 */
@Component({
  selector: "sone-dock",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: "<ng-content />",
  host: {
    "[attr.aria-label]": "ariaLabel()",
    "[attr.aria-orientation]": "orientation()",
    "[attr.data-orientation]": "orientation()",
    "[attr.data-position]": "position()",
    "[attr.data-align]": "align()",
    "[attr.data-size]": "size()",
    "[attr.data-floating]": "floating() ? '' : null",
  },
  providers: [
    {
      provide: SONE_DOCK,
      useExisting: forwardRef(() => SoneDockComponent),
    },
    {
      provide: SONE_TOOLTIP_SIDE,
      useFactory: () => {
        const dock: SoneDockComponent = inject(
          forwardRef(() => SoneDockComponent),
        );
        return () => TOOLTIP_SIDE[dock.position()];
      },
    },
  ],
})
export class SoneDockComponent implements SoneDockContext {
  /** The edge it docks to. */
  readonly position = input<DockPosition>("bottom");
  /** Where along that edge: centred, or at its start or end. */
  readonly align = input<DockAlign>("center");
  readonly size = input<DockSize>("default");
  /** Pin to the edge of the nearest positioned ancestor (`position: relative`). */
  readonly floating = input(true, { transform: booleanAttribute });
  readonly ariaLabel = input<string>(
    $localize`:Toolbar of drawing tools:Tools`,
  );

  readonly orientation = computed(() =>
    this.position() === "left" || this.position() === "right"
      ? "vertical"
      : "horizontal",
  );

  /** @internal The UI SDK instance the tools render from. */
  readonly handle: PrimitiveHandle<DockPrimitive> = usePrimitive(
    dockPrimitive,
    () => ({ orientation: this.orientation() }),
  );

  private readonly items = contentChildren(SoneDockItemDirective, {
    descendants: true,
  });

  /** @internal The Tab stop in server HTML: the active tool, else the first enabled one. */
  readonly first = computed<unknown>(() => {
    const enabled = this.items().filter((item) => !item.disabled());
    return enabled.find((item) => item.active()) ?? enabled[0];
  });

  constructor() {
    usePart(this.handle, "root");
  }
}
