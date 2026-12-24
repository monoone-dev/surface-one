import { useEffect, useInsertionEffect, useRef } from "react";

/** How long a press rests before it repeats, and how often it does (ms), as on the web. */
const REPEAT_DELAY_MS = 400;
const REPEAT_EVERY_MS = 60;

export interface RepeatPress {
  readonly delayLongPress: number;
  readonly onPress: () => void;
  readonly onLongPress: () => void;
  readonly onPressOut: () => void;
}

/**
 * The `Pressable` props of a button that runs `step` once when tapped, and again and again
 * while held until `step` returns `false` (at a bound) or the press ends: the native twin of
 * the web's repeating press. A scroll that takes the press over ends it.
 */
export function useRepeatPress(step: () => boolean): RepeatPress {
  // A held button steps between renders: it reads the latest one.
  const latest = useRef(step);
  useInsertionEffect(() => {
    latest.current = step;
  });
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stop = (): void => {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
  };
  useEffect(() => stop, []);
  const tick = (): void => {
    timer.current = latest.current() ? setTimeout(tick, REPEAT_EVERY_MS) : null;
  };
  return {
    delayLongPress: REPEAT_DELAY_MS,
    onPress: () => void latest.current(),
    // A press that went long gets no onPress when it ends.
    onLongPress: () => {
      stop();
      tick();
    },
    onPressOut: stop,
  };
}
