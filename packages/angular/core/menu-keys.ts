// The items of an open menu and its keys (WAI-ARIA menu pattern), shared by the menu, the
// context menu and the menubar of all three frameworks. Angular-free: the private core
// re-exports this file for the Vue and React twins. Browser-only.
import {
  createTypeaheadBuffer,
  isTypeaheadKey,
  listNavigationIndex,
  typeaheadIndex,
} from "./list-navigation";
import { closeOnEscape } from "./overlay-layer";

/** Every item of a menu, disabled ones included. */
export const MENU_ITEM_SELECTOR =
  "[role='menuitem'], [role='menuitemcheckbox'], [role='menuitemradio']";
const KEEP_OPEN_SELECTOR = "[aria-haspopup='menu'], [data-menu-keep-open]";

const isDisabled = (item: HTMLElement): boolean =>
  item.getAttribute("aria-disabled") === "true" ||
  (item instanceof HTMLButtonElement && item.disabled);

/** The items the keyboard moves over: enabled and not hidden. */
export function enabledMenuItems(root: HTMLElement | null): HTMLElement[] {
  if (!root) return [];
  return Array.from(
    root.querySelectorAll<HTMLElement>(MENU_ITEM_SELECTOR),
  ).filter((item) => !isDisabled(item) && !item.closest("[hidden]"));
}

/** True when a click on `target` activates an item that closes the menu. */
export function menuClosesOnClick(
  root: HTMLElement | null,
  target: EventTarget | null,
): boolean {
  if (!root || !(target instanceof Element)) return false;
  const item = target.closest<HTMLElement>(MENU_ITEM_SELECTOR);
  return (
    !!item &&
    root.contains(item) &&
    !item.matches(KEEP_OPEN_SELECTOR) &&
    !isDisabled(item)
  );
}

/**
 * The keys of an open menu: Arrow keys, Home / End and typeahead move over `items`,
 * Enter / Space activate, Escape and Tab close.
 */
export function createMenuKeys(options: {
  readonly items: () => HTMLElement[];
  readonly close: (restoreFocus: boolean) => void;
}): (event: KeyboardEvent) => void {
  const typeahead = createTypeaheadBuffer();
  return (event) => {
    const key = event.key;
    if (key === "Tab") {
      // APG menu: Tab closes the menu. An enclosing dialog may already have moved
      // focus on (default prevented); otherwise focusing the trigger lets the
      // browser's own Tab move on from it.
      options.close(!event.defaultPrevented);
      return;
    }
    if (closeOnEscape(event, options.close)) return;
    const items = options.items();
    const active = items[0]?.ownerDocument.activeElement as HTMLElement | null;
    const current = items.findIndex((item) => item === active);
    const next = listNavigationIndex(key, current, items.length);
    if (next !== null) {
      event.preventDefault();
      items[next]?.focus();
      return;
    }
    if ((key === "Enter" || key === " ") && active && current >= 0) {
      event.preventDefault();
      active.click();
      return;
    }
    if (isTypeaheadKey(event)) {
      const labels = items.map((item) => item.textContent ?? "");
      const index = typeaheadIndex(labels, current, typeahead(key));
      if (index >= 0) {
        event.preventDefault();
        items[index]?.focus();
      }
    }
  };
}
