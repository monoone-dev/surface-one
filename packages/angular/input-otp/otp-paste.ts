// Angular-free, so the Vue and React twins share it through @surface-one/core.

/**
 * Pastes `text` into the code field without the characters `test` refuses. The browser
 * applies `maxlength` to the raw text, so the dash of `k7m2-pq9x` would cost the last
 * character of the code. An `input` event follows, as after a native paste.
 *
 * Returns `false` when there is nothing to strip: the browser then pastes as usual.
 */
export function pasteOtp(
  field: HTMLInputElement,
  text: string,
  test: RegExp,
  size: number,
): boolean {
  if (field.readOnly || field.disabled) return false;
  const kept = Array.from(text).filter((ch) => test.test(ch));
  if (kept.join("") === text) return false;

  const end = field.value.length;
  const from = field.selectionStart ?? end;
  const to = field.selectionEnd ?? end;
  const room = Math.max(0, size - (end - (to - from)));
  const insert = kept.slice(0, room).join("");
  if (insert) {
    field.setRangeText(insert, from, to, "end");
    field.dispatchEvent(new Event("input", { bubbles: true }));
  }
  return true;
}
