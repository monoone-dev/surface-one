// The tooltip of all three frameworks: the DOM behind Angular's `[soneTooltip]`, the Vue
// `v-sone-tooltip` and the React `useSoneTooltip` / `<SoneTooltip>`. A short label on hover
// and keyboard focus, placed on the preferred side (flipped when it does not fit). The
// bubble is `aria-hidden`: the control keeps naming itself as it already did, or a screen
// reader would announce the name twice. Whether focus came from the keyboard is UI SDK's
// call. Angular-free: the private core re-exports this file. Browser-only.
import { isFocusFromKeyboard } from "@ui-sdk/core";

import {
  computeFloatingPosition,
  type FloatingPosition,
} from "./floating-position";

const SHOW_DELAY_MS = 350;
const OFFSET_PX = 8;
const MARGIN_PX = 8;
const ARROW_INSET_PX = 12;

export type TooltipSide = "top" | "right" | "bottom" | "left";
export type TooltipAlign = "start" | "center" | "end";

export interface TooltipOptions {
  readonly text?: string;
  readonly side?: TooltipSide;
  readonly align?: TooltipAlign;
  readonly arrow?: boolean;
  readonly disabled?: boolean;
  readonly showDelay?: number;
}

/** The tooltip text, or an options object. */
export type TooltipValue = string | TooltipOptions | null | undefined;

const OPPOSITE: Record<TooltipSide, TooltipSide> = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left",
};

/**
 * Whether the focus that just moved came from the keyboard: not from a click, nor from a
 * dialog closed by a click, nor from the window getting focus back. UI SDK follows the keys
 * and the pointer from the first call on, so call it once before the first focus.
 */
export const isKeyboardFocus = (): boolean => isFocusFromKeyboard();

/** The options in full: a string is the text, `side` the fallback side. */
export function resolveTooltipOptions(
  value: TooltipValue,
  side?: TooltipSide,
): Required<TooltipOptions> {
  const v = typeof value === "string" ? { text: value } : (value ?? {});
  return {
    text: v.text ?? "",
    side: v.side ?? side ?? "bottom",
    align: v.align ?? "center",
    arrow: v.arrow ?? true,
    disabled: v.disabled ?? false,
    showDelay: v.showDelay ?? SHOW_DELAY_MS,
  };
}

/** The bound text, else the host's native `title` (moved aside so two tooltips never show). */
function resolveText(el: HTMLElement, options: TooltipOptions): string {
  const bound = options.text?.trim();
  if (bound) return bound;
  const title = el.getAttribute("title")?.trim() ?? "";
  if (title) {
    el.removeAttribute("title");
    el.dataset["tooltip"] = title;
  }
  return title || (el.dataset["tooltip"] ?? "");
}

/** The room a placement has on its own side: height above / below, width beside. */
const mainRoom = (placed: FloatingPosition): number =>
  placed.side === "top" || placed.side === "bottom"
    ? placed.maxHeight
    : placed.maxWidth;

function place(
  el: HTMLElement,
  bubble: HTMLElement,
  options: Required<TooltipOptions>,
): void {
  const anchor = el.getBoundingClientRect();
  const box = { width: bubble.offsetWidth, height: bubble.offsetHeight };
  const view = el.ownerDocument.defaultView;
  const vw = view?.innerWidth ?? 0;
  const vh = view?.innerHeight ?? 0;
  const { align } = options;
  const at = (side: TooltipSide): FloatingPosition =>
    computeFloatingPosition(
      anchor,
      box,
      { width: vw, height: vh },
      { side, align, offset: OFFSET_PX, margin: MARGIN_PX, flip: false },
    );

  // The preferred side unless the bubble only fits on the opposite one.
  const preferred = at(options.side);
  const opposite = at(OPPOSITE[options.side]);
  const fits = (placed: FloatingPosition): boolean =>
    (placed.side === "top" || placed.side === "bottom"
      ? box.height
      : box.width) <= mainRoom(placed);
  const placed = fits(preferred) || !fits(opposite) ? preferred : opposite;
  const side = placed.side;
  const vertical = side === "top" || side === "bottom";
  // A tooltip is never capped: when it fits on neither side it still stays whole on
  // screen, overlapping its anchor.
  const keep = (at: number, size: number, room: number): number =>
    Math.max(MARGIN_PX, Math.min(at, room - size - MARGIN_PX));
  const left = keep(placed.x, box.width, vw);
  const top = keep(placed.y, box.height, vh);

  bubble.dataset["side"] = side;
  bubble.dataset["align"] = align;
  bubble.style.top = `${Math.round(top)}px`;
  bubble.style.left = `${Math.round(left)}px`;

  const span = vertical ? box.width : box.height;
  const target = vertical
    ? anchor.left + anchor.width / 2 - left
    : anchor.top + anchor.height / 2 - top;
  const lo = Math.min(ARROW_INSET_PX, span / 2);
  const arrowAt = Math.max(lo, Math.min(target, span - lo));
  bubble.style.setProperty(
    "--sone-tooltip-arrow-at",
    `${Math.round(arrowAt)}px`,
  );
}

/**
 * Attaches a tooltip to an element and returns the cleanup; `read()` is called on every
 * hover / focus, so the latest options always apply. Focus shows it when it came from the
 * keyboard: not when a click moved it, nor when a dialog closed by a click gives it back.
 * Escape hides an open tooltip and nothing else, so the dialog or menu under it stays.
 */
export function attachSoneTooltip(
  el: HTMLElement,
  read: () => Required<TooltipOptions>,
): () => void {
  const doc = el.ownerDocument;
  let bubble: HTMLElement | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;

  const onEscape = (event: KeyboardEvent): void => {
    if (event.key !== "Escape") return;
    if (bubble) {
      // On the way down, before the panel that has the focus sees the key.
      event.preventDefault();
      event.stopPropagation();
    }
    hide();
  };
  const hide = (): void => {
    if (timer !== null) clearTimeout(timer);
    timer = null;
    bubble?.remove();
    bubble = null;
    doc.removeEventListener("keydown", onEscape, true);
  };
  const show = (
    text: string,
    delay: number,
    options: Required<TooltipOptions>,
  ): void => {
    hide();
    if (!el.isConnected) return;
    bubble = doc.createElement("div");
    bubble.className = "sone-tooltip";
    bubble.setAttribute("aria-hidden", "true");
    bubble.dataset["slot"] = "tooltip-content";
    bubble.dataset["state"] = delay > 0 ? "delayed-open" : "instant-open";
    if (options.arrow) bubble.dataset["arrow"] = "";
    bubble.textContent = text;
    bubble.dataset["side"] = options.side;
    doc.body.appendChild(bubble);
    doc.addEventListener("keydown", onEscape, true);
    place(el, bubble, options);
  };
  const enter = (): void => {
    const options = read();
    hide();
    // Off: the host keeps its native `title`.
    if (options.disabled) return;
    const text = resolveText(el, options);
    if (!text) return;
    const delay = Number.isFinite(options.showDelay)
      ? Math.max(0, options.showDelay)
      : SHOW_DELAY_MS;
    timer = setTimeout(() => show(text, delay, options), delay);
    doc.addEventListener("keydown", onEscape, true);
  };
  const focus = (): void => {
    if (isKeyboardFocus()) enter();
  };

  // Follow the keyboard from now on, not from the first focus.
  isKeyboardFocus();
  const listeners: [string, () => void][] = [
    ["mouseenter", enter],
    ["focusin", focus],
    ["mouseleave", hide],
    ["focusout", hide],
    ["click", hide],
  ];
  for (const [type, fn] of listeners) el.addEventListener(type, fn);
  return () => {
    hide();
    for (const [type, fn] of listeners) el.removeEventListener(type, fn);
  };
}
