import {
  type EditorState,
  StateEffect,
  StateField,
  type Transaction,
} from "@codemirror/state";
import { EditorView, ViewPlugin } from "@codemirror/view";

// Which markdown source is shown raw. One field decides it for the inline marks, the block
// markers and the tables, so nothing moves under the pointer or while a selection grows:
// only a resting caret reveals the source it touches.

/** How long after a click the source stays rendered, so a double click hits the same text. */
const SETTLE_MS = 200;

type Pointer = "idle" | "down" | "settling";

interface Caret {
  readonly from: number;
  readonly to: number;
}

interface RevealState {
  readonly focused: boolean;
  readonly pointer: Pointer;
  readonly carets: readonly Caret[];
}

const setFocused = StateEffect.define<boolean>();
const setPointer = StateEffect.define<Pointer>();

const NO_CARETS: readonly Caret[] = [];

function sameCarets(a: readonly Caret[], b: readonly Caret[]): boolean {
  return (
    a === b ||
    (a.length === b.length &&
      a.every((c, i) => c.from === b[i].from && c.to === b[i].to))
  );
}

function updateReveal(value: RevealState, tr: Transaction): RevealState {
  let { focused, pointer } = value;
  for (const effect of tr.effects) {
    if (effect.is(setFocused)) focused = effect.value;
    if (effect.is(setPointer)) pointer = effect.value;
  }
  // The keyboard takes over at once: there is no second click to wait for.
  if (
    pointer === "settling" &&
    (tr.docChanged || (tr.selection && !tr.isUserEvent("select.pointer")))
  ) {
    pointer = "idle";
  }
  let carets = value.carets;
  if (tr.docChanged) {
    carets = carets.map((c) => ({
      from: tr.changes.mapPos(c.from, -1),
      to: tr.changes.mapPos(c.to, 1),
    }));
  }
  const { ranges } = tr.state.selection;
  if (!focused) {
    carets = NO_CARETS;
  } else if (pointer === "idle" && ranges.every((r) => r.empty)) {
    carets = ranges.map((r) => ({ from: r.head, to: r.head }));
  }
  if (sameCarets(carets, value.carets)) carets = value.carets;
  return focused === value.focused &&
    pointer === value.pointer &&
    carets === value.carets
    ? value
    : { focused, pointer, carets };
}

const revealField = StateField.define<RevealState>({
  create: () => ({ focused: false, pointer: "idle", carets: NO_CARETS }),
  update: updateReveal,
});

/** The carets whose source is shown; the same array while nothing changed. */
export function revealedCarets(state: EditorState): readonly Caret[] {
  return state.field(revealField).carets;
}

/** Whether the source of `[from, to]` is shown (a caret on either edge counts). */
export function isRevealed(
  state: EditorState,
  from: number,
  to: number,
): boolean {
  return revealedCarets(state).some((c) => c.from <= to && c.to >= from);
}

// `setState` recreates the field as unfocused without a focus event; re-sync it so the caret's
// source is not hidden under the rendered markup.
export function syncRevealFocus(view: EditorView): void {
  if (view.hasFocus) {
    view.dispatch({ effects: setFocused.of(true) });
  }
}

const pointerTracker = ViewPlugin.fromClass(
  class {
    private timer: ReturnType<typeof setTimeout> | undefined;
    private readonly doc: Document;
    private readonly win: Window | null;

    constructor(private readonly view: EditorView) {
      this.doc = view.dom.ownerDocument;
      this.win = this.doc.defaultView;
    }

    // Listens from `pointerdown`: the browser moves the focus, and the caret, only after it.
    press(event: PointerEvent): void {
      if (event.pointerType === "touch" || event.button !== 0) return;
      clearTimeout(this.timer);
      this.listen(true);
      this.view.dispatch({ effects: setPointer.of("down") });
    }

    private readonly release = (): void => {
      this.listen(false);
      // After CodeMirror's own `mouseup`, which may still place the caret.
      this.timer = setTimeout(() => {
        this.view.dispatch({ effects: setPointer.of("settling") });
        this.timer = setTimeout(() => {
          this.view.dispatch({ effects: setPointer.of("idle") });
        }, SETTLE_MS);
      });
    };

    private listen(on: boolean): void {
      const method = on ? "addEventListener" : "removeEventListener";
      this.doc[method]("mouseup", this.release, true);
      this.doc[method]("dragend", this.release, true);
      this.doc[method]("pointercancel", this.release, true);
      this.win?.[method]("blur", this.release);
    }

    destroy(): void {
      clearTimeout(this.timer);
      this.listen(false);
    }
  },
  {
    eventObservers: {
      pointerdown(event) {
        this.press(event);
      },
    },
  },
);

export const liveReveal = [
  revealField,
  pointerTracker,
  EditorView.focusChangeEffect.of((_state, focusing) =>
    setFocused.of(focusing),
  ),
];
