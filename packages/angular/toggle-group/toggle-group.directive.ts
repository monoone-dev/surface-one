import {
  Directive,
  HostAttributeToken,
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

import {
  tabsPrimitive,
  toggleGroupPrimitive,
  type TabsPrimitive,
  type ToggleGroupPrimitive,
} from "./toggle-group.primitive";

export type ToggleVariant = "default" | "outline" | "dashed";
export type ToggleSize = "sm" | "default" | "lg";
export type ToggleOrientation = "horizontal" | "vertical";
/** `single`: one item pressed at a time (pressing it again clears it); `multiple`: any number. */
export type ToggleGroupType = "single" | "multiple";
/** The group's `value`: the pressed item's value (`single`) or the pressed values (`multiple`). */
export type ToggleGroupValue = string | readonly string[] | null;

const toList = (v: ToggleGroupValue | undefined): readonly string[] =>
  v == null ? [] : typeof v === "string" ? [v] : v;

/**
 * `[soneToggleGroup]` — a set of toggle buttons; arrow keys move between them.
 *
 * Without `type`, each item takes its own `pressed`. With `type="single"` or
 * `"multiple"` the group presses the items that carry a `value`, two-way through
 * `[(value)]`, and becomes one Tab stop (roving tabindex: the last focused item, else
 * the first pressed one, else the first enabled one); items keep `aria-pressed`.
 */
@Directive({
  selector: "[soneToggleGroup]",
  host: {
    class: "toggle-group",
    "[attr.role]": "roleOut()",
    "[attr.data-variant]": "variant()",
    "[attr.data-size]": "size()",
    "[attr.data-spacing]": "spacing()",
    "[attr.data-stretch]": "stretch() ? '' : null",
    "[style.--toggle-group-spacing]": "spacing()",
  },
})
export class SoneToggleGroupDirective {
  readonly variant = input<ToggleVariant>("default");
  readonly size = input<ToggleSize>("default");
  readonly spacing = input(0, {
    transform: (v: unknown) => numberAttribute(v, 0),
  });
  readonly orientation = input<ToggleOrientation>("horizontal");
  /** Fill the container's width on one row, every item an equal share. */
  readonly stretch = input(false, { transform: booleanAttribute });
  /** The group presses its items (`single` / `multiple`); unset, each item's `pressed` decides. */
  readonly type = input<ToggleGroupType | null>(null);
  /** The pressed value (`single`, `null` for none) or values (`multiple`), two-way. */
  readonly value = model<ToggleGroupValue>(null);
  /** Every item disabled. */
  readonly disabled = input(false, { transform: booleanAttribute });

  private readonly authoredRole = inject(new HostAttributeToken("role"), {
    optional: true,
  });
  protected readonly roleOut = computed(
    () => this.authoredRole ?? (this.type() ? "group" : null),
  );

  /** @internal The UI SDK instance the items render from. */
  readonly handle: PrimitiveHandle<ToggleGroupPrimitive> = usePrimitive(
    toggleGroupPrimitive,
    () => ({
      value: this.value(),
      onValueChange: (value) => this.value.set(value),
      type: this.type(),
      orientation: this.orientation(),
      disabled: this.disabled(),
    }),
  );

  constructor() {
    usePart(this.handle, "root");
  }

  isOn(value: string): boolean {
    return toList(this.value()).includes(value);
  }

  toggle(value: string): void {
    if (this.disabled()) return;
    const on = this.isOn(value);
    if (this.type() === "multiple") {
      const list = toList(this.value());
      this.value.set(on ? list.filter((v) => v !== value) : [...list, value]);
    } else {
      this.value.set(on ? null : value);
    }
  }
}

/** `[soneToggleGroupItem]` — takes its variant, size and (with a `value` in a typed group) pressed state from the group. */
@Directive({
  selector: "[soneToggleGroupItem]",
  host: {
    class: "toggle",
    "[attr.data-variant]": "group?.variant() ?? 'default'",
    "[attr.data-size]": "group?.size() ?? 'default'",
  },
})
export class SoneToggleGroupItemDirective {
  protected readonly group = inject(SoneToggleGroupDirective, {
    optional: true,
  });
  private readonly uid = soneId("sone-toggle-group-item");
  readonly pressed = input(false, { transform: booleanAttribute });
  /** Its value in a group with `type`: the group presses it. */
  readonly value = input<string | null>(null);
  readonly disabled = input(false, { transform: booleanAttribute });

  constructor() {
    // Outside a group the item is one of its own: no `type`, so `pressed` decides.
    const handle =
      this.group?.handle ?? usePrimitive(toggleGroupPrimitive, () => ({}));
    usePart(handle, "item", () => ({
      value: this.value() ?? this.uid,
      unnamed: this.value() === null,
      pressed: this.pressed(),
      disabled: this.disabled(),
    }));
  }
}

@Directive({
  selector: "[soneToggle]",
  host: {
    class: "toggle",
    "data-slot": "toggle",
    "[attr.data-variant]": "variant()",
    "[attr.data-size]": "size()",
    "[attr.data-state]": "pressed() ? 'on' : 'off'",
    "[attr.aria-pressed]": "pressed()",
  },
})
export class SoneToggleDirective {
  readonly variant = input<ToggleVariant>("default");
  readonly size = input<ToggleSize>("default");
  readonly pressed = input(false, { transform: booleanAttribute });
}

export type TabsVariant = "default" | "line";

@Directive({
  selector: "[soneTabsList]",
  host: {
    class: "tabs-list",
    "[attr.data-variant]": "variant()",
    "[attr.data-stretch]": "stretch() ? '' : null",
    "[attr.aria-orientation]":
      "isTablist && orientation() === 'vertical' ? 'vertical' : null",
  },
})
export class SoneTabsListDirective {
  /** `aria-orientation` is only valid on a real `role="tablist"`. */
  protected readonly isTablist =
    inject(new HostAttributeToken("role"), { optional: true }) === "tablist";
  readonly variant = input<TabsVariant>("default");
  readonly orientation = input<ToggleOrientation>("horizontal");
  /** Fill the container's width, every trigger an equal share. */
  readonly stretch = input(false, { transform: booleanAttribute });

  /** @internal The UI SDK instance the triggers render from. */
  readonly handle: PrimitiveHandle<TabsPrimitive> = usePrimitive(
    tabsPrimitive,
    () => ({ orientation: this.orientation() }),
  );

  constructor() {
    usePart(this.handle, "list");
  }
}

@Directive({
  selector: "[soneTabsTrigger]",
  host: {
    class: "tabs-trigger",
    "[attr.data-icon]": "icon() ? '' : null",
  },
})
export class SoneTabsTriggerDirective {
  private readonly uid = soneId("sone-tabs-trigger");
  protected readonly isTab =
    inject(new HostAttributeToken("role"), { optional: true }) === "tab";
  readonly active = input(false, { transform: booleanAttribute });
  readonly icon = input(false, { transform: booleanAttribute });

  constructor() {
    const list = inject(SoneTabsListDirective, { optional: true });
    const handle =
      list?.handle ?? usePrimitive(tabsPrimitive, () => ({ standalone: true }));
    usePart(handle, "trigger", () => ({
      value: this.uid,
      active: this.active(),
      tab: this.isTab,
    }));
  }
}

export const SONE_TOGGLE_PARTS = [
  SoneToggleGroupDirective,
  SoneToggleGroupItemDirective,
  SoneToggleDirective,
  SoneTabsListDirective,
  SoneTabsTriggerDirective,
] as const;
