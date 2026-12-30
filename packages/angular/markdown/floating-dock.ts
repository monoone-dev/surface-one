/** A dock tracked by `trackFloatingDock`. */
export interface FloatingDockTracker {
  /** The room the dock takes at the bottom of the view (its height plus twice its gap). */
  readonly clearance: number;
  /** Stops tracking. */
  destroy(): void;
}

/**
 * Keeps a `position: fixed` toolbar docked to the bottom of what is visible of `anchor`
 * (the editor) inside its scrolling region: writes `--markdown-editor-dock-{left,right,
 * inset,h,w}` on the anchor on every resize, scroll and animation. Browser-only; `null`
 * without a window or `ResizeObserver`.
 */
export function trackFloatingDock(
  dock: HTMLElement,
  anchor: HTMLElement,
): FloatingDockTracker | null {
  const doc = dock.ownerDocument;
  const view = doc.defaultView;
  if (!view || typeof ResizeObserver === "undefined") {
    return null;
  }
  let clearance = 0;
  const region = scrollRegion(anchor);
  const setPx = (name: string, value: number) =>
    anchor.style.setProperty(`--markdown-editor-dock-${name}`, `${value}px`);
  const apply = (left: number, right: number, inset: number) => {
    setPx("left", left);
    setPx("right", right);
    setPx("inset", inset);
  };
  const place = () => {
    const box = anchor.getBoundingClientRect();
    // The bottom of what is visible of the region, but never above the editor's own top:
    // while the editor is still below the fold, the dock waits below it too.
    const bottom = Math.min(
      region?.getBoundingClientRect().bottom ?? Infinity,
      Math.max(view.innerHeight, box.top + clearance),
    );
    setPx("h", dock.offsetHeight);
    setPx("w", box.width);
    const left = box.left;
    const right = doc.documentElement.clientWidth - box.right;
    const inset = view.innerHeight - bottom;
    apply(left, right, inset);
    // A transformed ancestor (a filled enter animation) becomes the fixed dock's containing
    // block, so correct by where the dock actually landed.
    const landed = dock.getBoundingClientRect();
    const gap = parseFloat(view.getComputedStyle(dock).bottom) - inset;
    const dx = landed.left + landed.width / 2 - (box.left + box.width / 2);
    const dy = landed.bottom - (bottom - gap);
    if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
      apply(left - dx, right + dx, inset + dy);
    }
    clearance = dock.offsetHeight + 2 * gap;
  };
  const observer = new ResizeObserver(place);
  for (const el of [anchor, dock, region]) {
    if (el) observer.observe(el);
  }
  view.addEventListener("resize", place);
  // Any scroll can move the editor or its region (the page around a scrolling pane
  // included), so re-place on every scroll in the document, not only the region's.
  doc.addEventListener("scroll", place, { capture: true, passive: true });
  // An ancestor's enter animation moves the editor without resizing anything.
  // Never one of the dock's own: placing it would start the next, without end.
  const settle = (event: Event) => {
    if (event.target !== dock && event.target !== anchor) place();
  };
  doc.addEventListener("animationend", settle, true);
  doc.addEventListener("transitionend", settle, true);
  return {
    get clearance() {
      return clearance;
    },
    destroy() {
      clearance = 0;
      observer.disconnect();
      view.removeEventListener("resize", place);
      doc.removeEventListener("scroll", place, { capture: true });
      doc.removeEventListener("animationend", settle, true);
      doc.removeEventListener("transitionend", settle, true);
    },
  };
}

function scrollRegion(el: HTMLElement): HTMLElement | null {
  for (let node = el.parentElement; node; node = node.parentElement) {
    const overflow = getComputedStyle(node).overflowY;
    if (overflow === "auto" || overflow === "scroll") {
      return node;
    }
  }
  return null;
}
