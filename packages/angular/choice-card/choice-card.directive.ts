import {
  Directive,
  ElementRef,
  HostAttributeToken,
  booleanAttribute,
  computed,
  contentChild,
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
import { soneId } from "@surface-one/angular/core";

import { choicePrimitive, type ChoicePrimitive } from "./choice-card.primitive";

@Directive({ selector: "[soneChoiceGroup]" })
export class SoneChoiceGroupDirective {
  readonly orientation = input<"vertical" | "horizontal" | null>(null);

  /** @internal The UI SDK instance the cards render from. */
  readonly handle: PrimitiveHandle<ChoicePrimitive> = usePrimitive(
    choicePrimitive,
    () => ({ orientation: this.orientation() }),
  );

  private readonly cards = contentChildren(
    forwardRef(() => SoneChoiceCardDirective),
    { descendants: true },
  );

  /** @internal The Tab stop in server HTML: the checked card, else the first enabled one. */
  readonly first = computed<SoneChoiceCardDirective | undefined>(() => {
    const cards = this.cards();
    return (
      cards.find((card) => card.selected()) ??
      cards.find((card) => !card.isDisabled()) ??
      cards[0]
    );
  });

  constructor() {
    usePart(this.handle, "group");
  }
}

@Directive({
  selector: "[soneChoiceCard]",
  host: { class: "choice-card" },
})
export class SoneChoiceCardDirective {
  private readonly group = inject(SoneChoiceGroupDirective, { optional: true });
  readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  /** A radio in a group; outside one only if its owner says `role="radio"`. */
  private readonly radio =
    !!this.group ||
    inject(new HostAttributeToken("role"), { optional: true }) === "radio";

  // No input named `disabled` on purpose: owners bind the native `[disabled]` (or a
  // disabled `<fieldset>` wraps the set), and an `input()` would swallow that binding.
  readonly selected = input(false, { transform: booleanAttribute });
  readonly orientation = input<"vertical" | "horizontal">("vertical");

  protected readonly indicator = contentChild(
    forwardRef(() => SoneChoiceCardIndicatorDirective),
  );

  constructor() {
    const uid = soneId("sone-choice-card");
    const handle =
      this.group?.handle ??
      usePrimitive(choicePrimitive, () => ({ standalone: true }));
    usePart(handle, "card", () => ({
      value: uid,
      selected: this.selected(),
      orientation: this.orientation(),
      indicator: !!this.indicator(),
      radio: this.radio,
      first: this.group?.first() === this,
    }));
  }

  isDisabled(): boolean {
    return (
      this.host.matches(":disabled") ||
      this.host.getAttribute("aria-disabled") === "true"
    );
  }
}

@Directive({
  selector: "[soneChoiceCardTitle]",
  host: { class: "choice-card-title", "data-slot": "choice-card-title" },
})
export class SoneChoiceCardTitleDirective {}

@Directive({
  selector: "[soneChoiceCardDescription]",
  host: {
    class: "choice-card-description",
    "data-slot": "choice-card-description",
  },
})
export class SoneChoiceCardDescriptionDirective {}

@Directive({
  selector: "[soneChoiceCardIndicator]",
  host: {
    class: "choice-card-indicator",
    "data-slot": "choice-card-indicator",
    "aria-hidden": "true",
  },
})
export class SoneChoiceCardIndicatorDirective {}

export const SONE_CHOICE_CARD_PARTS = [
  SoneChoiceGroupDirective,
  SoneChoiceCardDirective,
  SoneChoiceCardTitleDirective,
  SoneChoiceCardDescriptionDirective,
  SoneChoiceCardIndicatorDirective,
] as const;
