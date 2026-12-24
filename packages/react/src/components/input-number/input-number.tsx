"use client";

import {
  createElement,
  useCallback,
  useInsertionEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type Ref,
  type ReactElement,
} from "react";

import {
  bindStepButton,
  numberFieldKey,
  numberFromDraft,
  stepNumber,
} from "@surface-one/core";

import { useSoneMessages } from "../../context/messages";
import { useControllable } from "@surface-one/core/react/controllable";
import { SoneButton } from "../button/button";
import { SoneIcon } from "../icon/icon";

export type InputNumberSize = "sm" | "default";

export interface SoneInputNumberProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "defaultValue"
> {
  /** The number (controlled; `null` = empty), with `onValueChange`; or `defaultValue`. */
  readonly value?: number | null;
  readonly defaultValue?: number | null;
  readonly onValueChange?: (value: number | null) => void;
  readonly min?: number | null;
  readonly max?: number | null;
  readonly step?: number;
  readonly size?: InputNumberSize;
  readonly placeholder?: string;
  readonly inputId?: string | null;
  readonly ariaLabel?: string | null;
  readonly disabled?: boolean;
  readonly invalid?: boolean;
  readonly decrementLabel?: string | null;
  readonly incrementLabel?: string | null;
  readonly ref?: Ref<HTMLElement>;
}

/**
 * `<sone-input-number>` — a number field with − and + buttons (they repeat while held), a WAI-ARIA spinbutton
 * (↑ / ↓, Page Up / Down, Home / End): `value` / `defaultValue` / `onValueChange`
 * (`number | null`). Other props go to the host.
 */
export function SoneInputNumber({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  min = null,
  max = null,
  step = 1,
  size = "default",
  placeholder = "",
  inputId,
  ariaLabel,
  disabled = false,
  invalid = false,
  decrementLabel,
  incrementLabel,
  ...rest
}: SoneInputNumberProps): ReactElement {
  const messages = useSoneMessages();
  const [value, setValue] = useControllable<number | null>(
    valueProp,
    defaultValue,
    onValueChange,
  );
  const [draft, setDraft] = useState<string | null>(null);

  const text = draft !== null ? draft : value === null ? "" : String(value);
  const atMin = value !== null && min !== null && value <= min;
  const atMax = value !== null && max !== null && value >= max;

  const limits = { min, max, step };
  const commit = (v: number | null): void => {
    setDraft(null);
    setValue(v);
  };
  const stepBy = (times: number): void => {
    if (disabled) return;
    commit(stepNumber(draft, value, times, limits));
  };
  const parseDraft = (): void => {
    if (draft === null) return;
    commit(numberFromDraft(draft, value, limits));
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
    const action = numberFieldKey(e, limits);
    if (!action) return;
    if ("commit" in action) return parseDraft();
    e.preventDefault();
    if ("steps" in action) stepBy(action.steps);
    else commit(action.value);
  };

  // A held button steps between renders: it reads the latest ones.
  const press = useRef<(dir: -1 | 1) => boolean>(() => false);
  useInsertionEffect(() => {
    press.current = (dir) => {
      if (dir < 0 ? atMin : atMax) return false;
      stepBy(dir);
      return true;
    };
  });
  const decrementRef = useCallback(
    (el: HTMLElement | null) =>
      el ? bindStepButton(el, () => press.current(-1)) : undefined,
    [],
  );
  const incrementRef = useCallback(
    (el: HTMLElement | null) =>
      el ? bindStepButton(el, () => press.current(1)) : undefined,
    [],
  );

  const stepButton = (dir: -1 | 1) => (
    <SoneButton
      className="input-number-step"
      variant="ghost"
      size={size === "sm" ? "icon-xs" : "icon-sm"}
      type="button"
      tabIndex={-1}
      data-slot={dir < 0 ? "input-number-decrement" : "input-number-increment"}
      aria-label={
        dir < 0
          ? (decrementLabel ?? messages.decrease)
          : (incrementLabel ?? messages.increase)
      }
      aria-controls={inputId ?? undefined}
      disabled={disabled || (dir < 0 ? atMin : atMax)}
      ref={dir < 0 ? decrementRef : incrementRef}
    >
      <SoneIcon icon={dir < 0 ? "minus" : "plus"} />
    </SoneButton>
  );

  return createElement(
    "sone-input-number",
    {
      "data-slot": "input-number",
      "data-size": size,
      "data-invalid": invalid ? "true" : undefined,
      "data-disabled": disabled ? "true" : undefined,
      ...rest,
    },
    stepButton(-1),
    <input
      className="input-number-field"
      data-slot="input-number-field"
      type="text"
      inputMode="decimal"
      autoComplete="off"
      role="spinbutton"
      id={inputId ?? undefined}
      aria-label={ariaLabel ?? undefined}
      aria-valuenow={value ?? undefined}
      aria-valuemin={min ?? undefined}
      aria-valuemax={max ?? undefined}
      aria-invalid={invalid ? "true" : undefined}
      placeholder={placeholder}
      value={text}
      disabled={disabled}
      onChange={(e) => setDraft(e.target.value)}
      onKeyDown={onKeyDown}
      onBlur={parseDraft}
    />,
    stepButton(1),
  );
}
