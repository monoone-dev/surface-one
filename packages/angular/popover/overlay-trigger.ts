import { DOCUMENT, isPlatformBrowser } from "@angular/common";
import {
  DestroyRef,
  Directive,
  ElementRef,
  EmbeddedViewRef,
  Injector,
  PLATFORM_ID,
  TemplateRef,
  ViewContainerRef,
  afterNextRender,
  booleanAttribute,
  effect,
  inject,
  input,
  model,
  signal,
  untracked,
} from "@angular/core";

import {
  SONE_FOCUS_SCOPE,
  createOverlayLayer,
  focusPopoverPanel,
  popoverPanelKeyDown,
  popoverTriggerKeyDown,
  type FloatingAlign,
  type FloatingRect,
  type FloatingSide,
  soneId,
} from "@surface-one/angular/core";

/**
 * A panel a `sonePopoverTrigger` / `soneMenuTrigger` can open by reference
 * (`[soneMenuTrigger]="menu"` with `<div soneMenu #menu="soneMenu">`): while a
 * trigger controls it, it is `hidden` until opened, then moved into the trigger's
 * overlay layer on `<body>` and back when closed. Untouched when no trigger uses it.
 */
export abstract class SoneOverlayPanel {
  readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** @internal Called by the trigger that controls this panel. */
  setShown(shown: boolean): void {
    this.element.toggleAttribute("hidden", !shown);
  }
}

/** The context of a panel template: `let-close` (or `let-close="close"`) closes it. */
export interface SoneOverlayContext {
  readonly $implicit: () => void;
  readonly close: () => void;
}

/** What a trigger opens: an `<ng-template>`, or a `[sonePopover]` / `[soneMenu]` panel by reference. */
export type SoneOverlayContent =
  TemplateRef<SoneOverlayContext> | SoneOverlayPanel;

/**
 * The open / close / place / dismiss logic shared by `sonePopoverTrigger` and
 * `soneMenuTrigger` (spartan/ui's brnPopoverTrigger / brnMenuTrigger). The panel
 * is rendered into an overlay layer appended to `<body>` (so no ancestor's
 * `overflow`, `transform` or stacking context can clip it), placed next to the
 * trigger, re-placed on scroll and resize, and dismissed through the stack of layers
 * every overlay shares (`createOverlayLayer`, on UI SDK).
 */
@Directive({
  host: {
    "[attr.aria-haspopup]": "haspopup",
    "[attr.aria-expanded]": "haspopup ? (open() ? 'true' : 'false') : null",
    "[attr.aria-controls]": "haspopup ? controls() : null",
    "[attr.data-state]": "open() ? 'open' : 'closed'",
    "(click)": "onTriggerClick($event)",
    "(keydown)": "onTriggerKeydown($event)",
  },
})
export abstract class SoneOverlayTriggerBase {
  /** The side of the trigger the panel opens on; it flips when that side lacks room. */
  readonly side = input<FloatingSide>("bottom");
  /** Alignment along the trigger's edge. */
  readonly align = input<FloatingAlign>("start");
  /** Gap between the trigger and the panel, in px. */
  readonly offset = input(4);
  /** Shown or not — `[(open)]`. */
  readonly open = model(false);
  /** Keep the panel open on a click outside it (Escape still closes it). */
  readonly keepOpenOnOutsideClick = input(false, {
    transform: booleanAttribute,
  });

  protected abstract readonly content: () => SoneOverlayContent | null;
  /** `aria-haspopup`; `null` (a hover card) drops it with `aria-expanded` and `aria-controls`. */
  protected abstract readonly haspopup: "dialog" | "menu" | "listbox" | null;

  protected readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  protected readonly doc = inject(DOCUMENT);
  private readonly vcr = inject(ViewContainerRef);
  protected readonly injector = inject(Injector);
  private readonly scope = inject(SONE_FOCUS_SCOPE, { optional: true });
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly _controls = signal<string | null>(null);
  protected readonly controls = this._controls.asReadonly();

  protected positioner: HTMLElement | null = null;
  protected panel: HTMLElement | null = null;
  private attached: SoneOverlayContent | null = null;
  private view: EmbeddedViewRef<SoneOverlayContext> | null = null;
  private placeholder: Comment | null = null;
  private cleanups: (() => void)[] = [];
  private readonly closeFn = (): void => this.close(true);
  private readonly layer = createOverlayLayer({
    anchor: () => this.anchorElement(),
    trigger: () => this.host,
    anchorRect: () => this.anchorRect(),
    side: () => this.side(),
    align: () => this.align(),
    offset: () => this.offset(),
    keepOpenOnOutsideClick: () => this.keepOpenOnOutsideClick(),
    close: (restoreFocus) => this.close(restoreFocus),
  });

  constructor() {
    effect(() => {
      const isOpen = this.open();
      const content = this.content();
      untracked(() => {
        // A referenced panel stays hidden in place until it opens (also on the server).
        if (content instanceof SoneOverlayPanel && content !== this.attached) {
          content.setShown(false);
        }
        if (!this.browser) return;
        if (!isOpen) {
          this.detach(false);
          return;
        }
        afterNextRender(() => this.sync(), { injector: this.injector });
      });
    });
    inject(DestroyRef).onDestroy(() => this.detach(false));
  }

  /** Closes the panel; with `restoreFocus`, focus goes back to the trigger. */
  close(restoreFocus = false): void {
    const focusWasInside =
      !!this.positioner &&
      this.positioner.contains(this.doc.activeElement as Node | null);
    this.open.set(false);
    this.detach(false);
    if (restoreFocus || focusWasInside) this.host.focus();
  }

  /** Re-measures and re-places the open panel (e.g. after its content changed size). */
  reposition(): void {
    this.layer.place();
  }

  protected onTriggerClick(event: MouseEvent): void {
    if (this.open()) {
      this.close(false);
      return;
    }
    this.beforeOpen(event.detail === 0 ? "first" : null);
    this.open.set(true);
  }

  protected onTriggerKeydown(event: KeyboardEvent): void {
    if (!this.open()) return;
    popoverTriggerKeyDown(
      event,
      this.positioner,
      (restoreFocus) => this.close(restoreFocus),
      !this.scope,
    );
  }

  /** Hook: called before a click / key opens the panel. */
  protected beforeOpen(_focus: "first" | "last" | null): void {}

  /** Hook: move focus into the panel once it is placed. */
  protected abstract focusPanel(): void;

  protected onPanelKeydown(event: KeyboardEvent): void {
    // Inside a dialog, its focus scope orders the panel's Tab stops.
    popoverPanelKeyDown(
      event,
      this.positioner,
      this.host,
      (restoreFocus) => this.close(restoreFocus),
      !this.scope,
    );
  }

  protected onPanelClick(_event: MouseEvent): void {}

  private sync(): void {
    const content = this.content();
    if (!this.open() || !content) {
      this.detach(false);
      return;
    }
    if (this.attached === content) {
      this.layer.place();
      return;
    }
    this.detach(false);
    this.attach(content);
  }

  private attach(content: SoneOverlayContent): void {
    const doc = this.doc;
    const positioner = doc.createElement("div");
    positioner.className = "overlay-positioner";
    positioner.setAttribute("data-slot", "overlay-positioner");
    let panel: HTMLElement | null;
    if (content instanceof TemplateRef) {
      const view = this.vcr.createEmbeddedView(content, {
        $implicit: this.closeFn,
        close: this.closeFn,
      });
      view.detectChanges();
      for (const node of view.rootNodes as Node[]) positioner.appendChild(node);
      this.view = view;
      panel =
        (view.rootNodes as Node[]).find(
          (n): n is HTMLElement => n instanceof HTMLElement,
        ) ?? null;
    } else {
      const el = content.element;
      this.placeholder = doc.createComment("sone-overlay-panel");
      el.parentNode?.insertBefore(this.placeholder, el);
      positioner.appendChild(el);
      content.setShown(true);
      panel = el;
    }
    doc.body.appendChild(positioner);
    this.positioner = positioner;
    this.panel = panel;
    this.attached = content;

    if (panel) {
      if (!panel.id) panel.id = soneId("sone-overlay-panel");
      this._controls.set(panel.id);
    }
    this.onAttach(panel);

    const listen = <K extends "keydown" | "click">(
      type: K,
      handler: (event: HTMLElementEventMap[K]) => void,
    ): void => {
      const fn = handler as EventListener;
      positioner.addEventListener(type, fn);
      this.cleanups.push(() => positioner.removeEventListener(type, fn));
    };
    // The scope registers its own key handling, so register it first; a closed panel unregisters.
    if (this.scope)
      this.cleanups.push(this.scope.registerPortal(this.host, positioner));
    listen("keydown", (e) => this.onPanelKeydown(e));
    listen("click", (e) => this.onPanelClick(e));
    this.layer.attach(positioner);
    this.focusPanel();
  }

  /**
   * Hook: the element the panel is placed next to (and that counts as inside the layer);
   * the trigger itself by default — a combobox anchors to its whole control.
   */
  protected anchorElement(): HTMLElement {
    return this.host;
  }

  /**
   * Hook: the rect the panel is placed against — the anchor element's by default; a
   * context menu places it at the pointer.
   */
  protected anchorRect(): FloatingRect {
    return this.anchorElement().getBoundingClientRect();
  }

  /** Hook: the panel element was just attached (or `null` for an element-less template). */
  protected onAttach(_panel: HTMLElement | null): void {}

  /** Hook: the panel is about to be removed. */
  protected onDetach(): void {}

  private detach(restoreFocus: boolean): void {
    if (!this.attached) return;
    this.onDetach();
    for (const fn of this.cleanups.splice(0)) fn();
    this.layer.detach();
    const content = this.attached;
    if (this.view) {
      this.view.destroy();
      this.view = null;
    } else if (content instanceof SoneOverlayPanel) {
      content.setShown(false);
      const placeholder = this.placeholder;
      if (placeholder?.parentNode) {
        placeholder.parentNode.insertBefore(content.element, placeholder);
      }
      placeholder?.remove();
      this.placeholder = null;
    }
    this.positioner?.remove();
    this.positioner = null;
    this.panel = null;
    this.attached = null;
    this._controls.set(null);
    if (restoreFocus) this.host.focus();
  }
}

/**
 * `[sonePopoverTrigger]` — opens a non-modal popover next to its host (spartan/ui
 * `brnPopoverTrigger`). Pass an `<ng-template>` (`let-close` closes it) or a
 * `[sonePopover]` panel by reference (`#pop="sonePopover"`). It closes on Escape
 * and on a click outside, returning focus to the trigger; inside a `sone-dialog`
 * the panel joins the dialog's focus trap.
 */
@Directive({
  selector: "[sonePopoverTrigger]",
  exportAs: "sonePopoverTrigger",
})
export class SonePopoverTriggerDirective extends SoneOverlayTriggerBase {
  readonly content = input<SoneOverlayContent | null>(null, {
    alias: "sonePopoverTrigger",
  });
  protected readonly haspopup = "dialog";

  protected focusPanel(): void {
    focusPopoverPanel(this.panel);
  }
}
