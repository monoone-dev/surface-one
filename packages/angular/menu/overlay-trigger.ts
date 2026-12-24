import { Directive, afterNextRender, input } from "@angular/core";

import {
  createMenuKeys,
  enabledMenuItems,
  focusPanelItself,
  menuClosesOnClick,
} from "@surface-one/angular/core";
import {
  SoneOverlayTriggerBase,
  type SoneOverlayContent,
} from "@surface-one/angular/popover";

import { SoneMenuDirective } from "./menu.directive";

/**
 * `[soneMenuTrigger]` — a menu button (spartan/ui `brnMenuTrigger`, WAI-ARIA menu
 * button pattern): opens a `[soneMenu]` panel, moves focus over its items with
 * Arrow keys, Home / End and typeahead, activates with Enter / Space and closes on
 * activation, Escape, Tab or a click outside. Items leave the Tab order while open.
 */
@Directive({
  selector: "[soneMenuTrigger]",
  exportAs: "soneMenuTrigger",
})
export class SoneMenuTriggerDirective extends SoneOverlayTriggerBase {
  readonly content = input<SoneOverlayContent | null>(null, {
    alias: "soneMenuTrigger",
  });
  protected readonly haspopup: "menu" | null = "menu";

  private focusOnOpen: "first" | "last" | null = null;
  private menu: SoneMenuDirective | null = null;
  private readonly menuKeys = createMenuKeys({
    items: () => enabledMenuItems(this.positioner),
    close: (restoreFocus) => this.close(restoreFocus),
  });

  protected override beforeOpen(focus: "first" | "last" | null): void {
    this.focusOnOpen = focus;
  }

  protected override onTriggerKeydown(event: KeyboardEvent): void {
    const key = event.key;
    if (["Enter", " ", "ArrowDown", "ArrowUp"].includes(key)) {
      event.preventDefault();
      const target = key === "ArrowUp" ? "last" : "first";
      if (this.open()) {
        this.focusItem(target);
      } else {
        this.beforeOpen(target);
        this.open.set(true);
      }
      return;
    }
    super.onTriggerKeydown(event);
  }

  protected override onAttach(panel: HTMLElement | null): void {
    const menuEl = panel?.matches('[data-slot="menu"]')
      ? panel
      : (panel?.querySelector<HTMLElement>('[data-slot="menu"]') ?? null);
    this.menu = menuEl ? SoneMenuDirective.forElement(menuEl) : null;
    this.menu?.setManaged(true);
  }

  protected override onDetach(): void {
    this.menu?.setManaged(false);
    this.menu = null;
  }

  protected focusPanel(): void {
    const focus = this.focusOnOpen;
    this.focusOnOpen = null;
    if (focus) {
      // Items get their tabindex from a signal: focus once that has rendered.
      afterNextRender(() => this.focusItem(focus), {
        injector: this.injector,
      });
      return;
    }
    if (this.panel) focusPanelItself(this.panel);
  }

  protected override onPanelKeydown(event: KeyboardEvent): void {
    this.menuKeys(event);
  }

  protected override onPanelClick(event: MouseEvent): void {
    if (menuClosesOnClick(this.positioner, event.target)) this.close(true);
  }

  private focusItem(which: "first" | "last"): void {
    const items = enabledMenuItems(this.positioner);
    items[which === "first" ? 0 : items.length - 1]?.focus();
  }
}
