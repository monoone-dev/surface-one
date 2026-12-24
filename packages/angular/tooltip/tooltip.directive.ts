import {
  DestroyRef,
  Directive,
  ElementRef,
  InjectionToken,
  afterNextRender,
  booleanAttribute,
  inject,
  input,
} from "@angular/core";
import {
  attachSoneTooltip,
  resolveTooltipOptions,
  type TooltipAlign,
  type TooltipSide,
} from "@surface-one/angular/core";

export type { TooltipAlign, TooltipSide } from "@surface-one/angular/core";

/**
 * Lets a container choose the side of the tooltips inside it when they set none —
 * a dock on the bottom edge of a canvas opens them upwards.
 */
export const SONE_TOOLTIP_SIDE = new InjectionToken<() => TooltipSide>(
  "SONE_TOOLTIP_SIDE",
);

/**
 * A short label on hover and keyboard focus. Replaces the host's native `title` rather
 * than sitting beside it — both at once would show two tooltips. The bubble is
 * `aria-hidden`; the control keeps naming itself as it already did, or a screen reader
 * would announce the name twice. Escape hides it and leaves the dialog or menu under it.
 */
@Directive({ selector: "[soneTooltip]" })
export class SoneTooltipDirective {
  readonly text = input<string>("", { alias: "soneTooltip" });
  /** `null`: the side its container asks for (`SONE_TOOLTIP_SIDE`), else `bottom`. */
  readonly side = input<TooltipSide | null>(null, { alias: "soneTooltipSide" });
  readonly align = input<TooltipAlign>("center", { alias: "soneTooltipAlign" });
  readonly arrow = input(true, {
    alias: "soneTooltipArrow",
    transform: booleanAttribute,
  });
  readonly disabled = input(false, {
    alias: "soneTooltipDisabled",
    transform: booleanAttribute,
  });
  readonly showDelay = input(350, { alias: "soneTooltipShowDelay" });

  private readonly contextSide = inject(SONE_TOOLTIP_SIDE, { optional: true });

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      destroyRef.onDestroy(
        attachSoneTooltip(el, () =>
          resolveTooltipOptions({
            text: this.text(),
            side: this.side() ?? this.contextSide?.() ?? "bottom",
            align: this.align(),
            arrow: this.arrow(),
            disabled: this.isDisabled(),
            showDelay: this.showDelay(),
          }),
        ),
      );
    });
  }

  /** Whether it stays hidden, asked on every hover and focus. */
  protected isDisabled(): boolean {
    return this.disabled();
  }
}
