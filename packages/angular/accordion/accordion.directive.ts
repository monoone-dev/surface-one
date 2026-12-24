import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  booleanAttribute,
  computed,
  inject,
  input,
  model,
  numberAttribute,
} from "@angular/core";
import {
  usePart,
  usePrimitive,
  type PrimitiveHandle,
} from "@ui-sdk/angular/primitive";
import { soneId } from "@surface-one/angular/core";
import { SoneIconComponent } from "@surface-one/angular/icon";

import {
  accordionPrimitive,
  type AccordionPrimitive,
} from "./accordion.primitive";
import {
  isAccordionItemOpen,
  toggleAccordionValue,
  type AccordionType,
  type AccordionValue,
} from "./accordion-state";

const state = (open: boolean) => (open ? "open" : "closed");

/**
 * `[soneAccordion]` / `<sone-accordion>` — a stack of headed sections that show and
 * hide their content (WAI-ARIA Accordion). `type` single or multiple, `collapsible`
 * (single), two-way `[(value)]` with the open item values. Up / Down, Home and End
 * move between the triggers.
 */
@Directive({
  selector: "[soneAccordion], sone-accordion",
  exportAs: "soneAccordion",
  host: { class: "accordion" },
})
export class SoneAccordionDirective {
  /** `single`: one item open at a time; `multiple`: any number. */
  readonly type = input<AccordionType>("single");
  /** A `single` accordion lets its open item close again. */
  readonly collapsible = input(false, { transform: booleanAttribute });
  /** Disables every item. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** The open item values: a value (or `null`) when `single`, a list when `multiple`. */
  readonly value = model<AccordionValue>(null);

  /** @internal The UI SDK instance the parts render from. */
  readonly handle: PrimitiveHandle<AccordionPrimitive> = usePrimitive(
    accordionPrimitive,
    () => ({
      value: this.value(),
      onValueChange: (value) => this.value.set(value),
      type: this.type(),
      collapsible: this.collapsible(),
      disabled: this.disabled(),
    }),
  );

  constructor() {
    usePart(this.handle, "root");
  }

  isOpen(item: string): boolean {
    return isAccordionItemOpen(this.value(), item);
  }

  toggle(item: string): void {
    const next = toggleAccordionValue(
      this.value(),
      item,
      this.type(),
      this.collapsible(),
    );
    if (next !== this.value()) this.value.set(next);
  }
}

/** `[soneAccordionItem]` / `<sone-accordion-item>` — one section: a trigger and its content. */
@Directive({
  selector: "[soneAccordionItem], sone-accordion-item",
  exportAs: "soneAccordionItem",
  host: { class: "accordion-item" },
})
export class SoneAccordionItemDirective {
  private readonly root = inject(SoneAccordionDirective);
  private readonly uid = soneId("sone-accordion-item");

  /** Names the item in the accordion's `value`; unique by default. */
  readonly value = input<string>(this.uid);
  readonly disabled = input(false, { transform: booleanAttribute });

  readonly open = computed(() => this.root.isOpen(this.value()));
  readonly isDisabled = computed(() => this.disabled() || this.root.disabled());
  readonly state = computed(() => state(this.open()));

  /** @internal What the item's parts tell the primitive. */
  readonly part = () => ({ value: this.value(), disabled: this.disabled() });
  /** @internal */
  readonly handle: PrimitiveHandle<AccordionPrimitive> = this.root.handle;

  constructor() {
    usePart(this.handle, "item", this.part);
  }

  get triggerId(): string {
    return this.handle.api.triggerId(this.value());
  }

  get contentId(): string {
    return this.handle.api.contentId(this.value());
  }

  toggle(): void {
    if (!this.isDisabled()) this.root.toggle(this.value());
  }
}

/** The button of `<sone-accordion-trigger>`: opens and closes the item, arrow keys move between the triggers. */
@Directive({ selector: "button[soneAccordionTriggerButton]" })
class SoneAccordionTriggerButtonDirective {
  constructor() {
    const item = inject(SoneAccordionItemDirective);
    usePart(item.handle, "trigger", item.part);
  }
}

/**
 * `<sone-accordion-trigger>` — the item's heading (`role="heading"`, `level`) with the
 * button that opens and closes it. Project an `[soneAccordionIcon]` to replace the chevron.
 */
@Component({
  selector: "sone-accordion-trigger",
  imports: [SoneAccordionTriggerButtonDirective, SoneIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "accordion-header" },
  templateUrl: "./accordion-trigger.component.html",
})
export class SoneAccordionTriggerComponent {
  /** The heading level of the trigger (`aria-level`). */
  readonly level = input(3, { transform: numberAttribute });

  constructor() {
    const item = inject(SoneAccordionItemDirective);
    usePart(item.handle, "header", () => ({
      ...item.part(),
      level: this.level(),
    }));
  }
}

/** `[soneAccordionContent]` / `<sone-accordion-content>` — the region the trigger shows. */
@Directive({
  selector: "[soneAccordionContent], sone-accordion-content",
  host: { class: "accordion-content" },
})
export class SoneAccordionContentDirective {
  constructor() {
    const item = inject(SoneAccordionItemDirective);
    usePart(item.handle, "content", item.part);
  }
}

/** `[soneAccordionIcon]` — your own icon in place of the chevron; it turns when open. */
@Directive({
  selector: "[soneAccordionIcon]",
  host: {
    class: "accordion-icon",
    "data-slot": "accordion-trigger-icon",
    "aria-hidden": "true",
  },
})
export class SoneAccordionIconDirective {}

export const SONE_ACCORDION_PARTS = [
  SoneAccordionDirective,
  SoneAccordionItemDirective,
  SoneAccordionTriggerComponent,
  SoneAccordionContentDirective,
  SoneAccordionIconDirective,
] as const;
