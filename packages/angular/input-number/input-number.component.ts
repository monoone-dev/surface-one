import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  booleanAttribute,
  computed,
  forwardRef,
  inject,
  input,
  model,
  numberAttribute,
  signal,
  viewChild,
} from "@angular/core";
import { NG_VALUE_ACCESSOR } from "@angular/forms";
import { SoneValueAccessor, bindStepButton } from "@surface-one/angular/core";
import { SoneButtonDirective } from "@surface-one/angular/button";
import { SoneIconComponent } from "@surface-one/angular/icon";

import {
  clampNumber,
  numberFieldKey,
  numberFromDraft,
  stepNumber,
  type NumberLimits,
} from "./input-number-value";

export type InputNumberSize = "sm" | "default";

const optionalNumber = (v: unknown): number | null =>
  v === null || v === undefined || v === "" ? null : numberAttribute(v);

/**
 * A number field with − and + buttons, which repeat while held — a quantity in a cart, a
 * count in a form.
 * The field is a WAI-ARIA spinbutton: ↑ / ↓ step, Page Up / Page Down step × 10,
 * Home / End jump to `min` / `max`; typed text is parsed and clamped on blur or
 * Enter. A ControlValueAccessor of `number | null`, or `[(value)]`.
 */
@Component({
  selector: "sone-input-number",
  imports: [SoneButtonDirective, SoneIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: "./input-number.component.html",
  styleUrl: "./input-number.component.scss",
  host: {
    "data-slot": "input-number",
    "[attr.data-size]": "size()",
    "[attr.data-invalid]": "invalid() ? 'true' : null",
    "[attr.data-disabled]": "isDisabled() ? 'true' : null",
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SoneInputNumberComponent),
      multi: true,
    },
  ],
})
export class SoneInputNumberComponent extends SoneValueAccessor<number | null> {
  readonly value = model<number | null>(null);
  readonly min = input(null, { transform: optionalNumber });
  readonly max = input(null, { transform: optionalNumber });
  readonly step = input(1, { transform: numberAttribute });
  readonly size = input<InputNumberSize>("default");
  readonly placeholder = input("");
  readonly inputId = input<string | null>(null);
  /** The field's accessible name, when no `<label for>` names it. */
  readonly ariaLabel = input<string | null>(null);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly decrementLabel = input(
    $localize`:Button that lowers a number field by one step:Decrease`,
  );
  readonly incrementLabel = input(
    $localize`:Button that raises a number field by one step:Increase`,
  );

  /** Text being typed; `null` shows the formatted value. */
  readonly draft = signal<string | null>(null);

  readonly text = computed(() => {
    const d = this.draft();
    if (d !== null) return d;
    const v = this.value();
    return v === null ? "" : String(v);
  });
  readonly atMin = computed(() => {
    const v = this.value();
    const min = this.min();
    return v !== null && min !== null && v <= min;
  });
  readonly atMax = computed(() => {
    const v = this.value();
    const max = this.max();
    return v !== null && max !== null && v >= max;
  });

  private readonly limits = computed<NumberLimits>(() => ({
    min: this.min(),
    max: this.max(),
    step: this.step(),
  }));
  private readonly decrement = viewChild.required<
    string,
    ElementRef<HTMLElement>
  >("decrement", { read: ElementRef });
  private readonly increment = viewChild.required<
    string,
    ElementRef<HTMLElement>
  >("increment", { read: ElementRef });

  constructor() {
    super();
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const bind = (
        button: ElementRef<HTMLElement>,
        dir: -1 | 1,
        atBound: () => boolean,
      ): void => {
        destroyRef.onDestroy(
          bindStepButton(button.nativeElement, () => {
            this.stepBy(dir);
            return !atBound();
          }),
        );
      };
      bind(this.decrement(), -1, this.atMin);
      bind(this.increment(), 1, this.atMax);
    });
  }

  protected disabledByComponent(): boolean {
    return this.disabled();
  }

  writeValue(v: unknown): void {
    const n = v === null || v === undefined || v === "" ? null : Number(v);
    this.value.set(n === null || Number.isFinite(n) ? n : null);
    this.draft.set(null);
  }

  /** Clamps to min/max and rounds to the step's decimals. */
  clamp(n: number): number {
    return clampNumber(n, this.limits());
  }

  stepBy(times: number): void {
    if (this.isDisabled()) return;
    this.commit(stepNumber(this.draft(), this.value(), times, this.limits()));
  }

  onInput(e: Event): void {
    this.draft.set((e.target as HTMLInputElement).value);
  }

  onKeydown(e: KeyboardEvent): void {
    const action = numberFieldKey(e, this.limits());
    if (!action) return;
    if ("commit" in action) {
      this.parseDraft();
      return;
    }
    e.preventDefault();
    if ("steps" in action) this.stepBy(action.steps);
    else if (!this.isDisabled()) this.commit(action.value);
  }

  onBlur(): void {
    this.parseDraft();
    this.onTouched();
  }

  private parseDraft(): void {
    if (this.draft() === null) return;
    this.commit(numberFromDraft(this.draft(), this.value(), this.limits()));
  }

  private commit(v: number | null): void {
    this.draft.set(null);
    if (v === this.value()) return;
    this.value.set(v);
    this.onChange(v);
  }
}
