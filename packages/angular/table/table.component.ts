import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChildren,
  input,
} from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import { SoneTableColumnComponent } from "./table-column.component";

/** What a cell template receives: `let-row` (`$implicit`) and `let-index="index"`. */
export interface SoneTableCellContext<T = unknown> {
  readonly $implicit: T;
  readonly index: number;
}

/** What a header template receives: the column (`let-column`). */
export interface SoneTableHeadContext<T = unknown> {
  readonly $implicit: SoneTableColumn<T>;
}

/** The `aria-sort` of a sorted column. */
export type SoneTableSort = "ascending" | "descending" | "none";

/**
 * A column given through the `columns` input — the shape of the Vue and React twins'
 * `columns` prop. A cell renders `cell` (an `<ng-template let-row>`), else the row's
 * `key` property as text.
 */
export interface SoneTableColumn<T = unknown> {
  readonly key: string;
  readonly header?: string;
  /** Keep the header for screen readers only. */
  readonly hideHeader?: boolean;
  readonly width?: string | null;
  readonly alignEnd?: boolean;
  /** The cell's name in the `stacked` layout; default: `header`. `""` shows none. */
  readonly label?: string | null;
  readonly cell?: TemplateRef<SoneTableCellContext<T>> | null;
  /** Renders the header cell's content (a sort button, a select-all checkbox) instead of `header`. */
  readonly head?: TemplateRef<SoneTableHeadContext<T>> | null;
  /** The header's `aria-sort`; set it on the sorted column only. */
  readonly sort?: SoneTableSort | null;
}

/** One column as the template draws it, from either source. */
interface ResolvedColumn {
  readonly key: string;
  readonly header: string;
  readonly hideHeader: boolean;
  readonly width: string | null;
  readonly alignEnd: boolean;
  readonly label: string | null;
  readonly cell: TemplateRef<SoneTableCellContext> | null;
  readonly head: TemplateRef<SoneTableHeadContext> | null;
  readonly headContext: SoneTableHeadContext | null;
  readonly sort: SoneTableSort | null;
}

/** `data-label`: the column's `label`, else its visible `header`; `null` for none. */
function cellLabel(
  label: string | null | undefined,
  header: string | undefined,
  hideHeader: boolean | undefined,
): string | null {
  return (label ?? (hideHeader ? null : header)) || null;
}

@Component({
  selector: "sone-table",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  templateUrl: "./table.component.html",
  styleUrl: "./table.component.scss",
  host: {
    "data-slot": "table-container",
    "[attr.data-wrap]": "wrap() ? '' : null",
    "[attr.data-stacked]": "stacked() ? '' : null",
  },
})
export class SoneTableComponent<T = unknown> {
  readonly rows = input.required<readonly T[]>();
  readonly trackBy = input.required<(row: T) => unknown>();
  readonly rowClass = input<(row: T) => Record<string, boolean>>(() => ({}));
  readonly isSelected = input<
    (row: T) => boolean,
    ((row: T) => boolean) | null | undefined
  >(() => false, { transform: (fn) => fn ?? (() => false) });
  readonly caption = input<string | null>(null);
  readonly emptyText = input<string | null>(null);
  /** Long cells wrap instead of being clipped, and the columns fit their content. */
  readonly wrap = input(false, { transform: booleanAttribute });
  /**
   * In a narrow container each row becomes a card: one line per cell, named by its
   * `data-label` (the column's `label`, else its `header`).
   */
  readonly stacked = input(false, { transform: booleanAttribute });
  /**
   * The columns as data (`{ key, header, cell }`), like the Vue and React twins — an
   * alternative to `<sone-table-column>` children, which win when both are given.
   */
  readonly columns = input<readonly SoneTableColumn<T>[] | null>(null);

  protected readonly columnChildren = contentChildren(SoneTableColumnComponent);

  protected readonly resolvedColumns = computed<readonly ResolvedColumn[]>(
    () => {
      const children = this.columnChildren();
      if (children.length > 0) {
        return children.map((col) => ({
          key: col.key(),
          header: col.header(),
          hideHeader: col.hideHeader(),
          width: col.width(),
          alignEnd: col.alignEnd(),
          label: cellLabel(col.label(), col.header(), col.hideHeader()),
          cell: (col.cellTemplate() ??
            null) as TemplateRef<SoneTableCellContext> | null,
          head: null,
          headContext: null,
          sort: col.sort(),
        }));
      }
      return (this.columns() ?? []).map((col) => ({
        key: col.key,
        header: col.header ?? "",
        hideHeader: col.hideHeader ?? false,
        width: col.width ?? null,
        alignEnd: col.alignEnd ?? false,
        label: cellLabel(col.label, col.header, col.hideHeader),
        cell: (col.cell ?? null) as TemplateRef<SoneTableCellContext> | null,
        head: (col.head ?? null) as TemplateRef<SoneTableHeadContext> | null,
        headContext: col.head
          ? ({ $implicit: col } as SoneTableHeadContext)
          : null,
        sort: col.sort ?? null,
      }));
    },
  );

  /** A cell with no template: the row's `key` property as text. */
  protected text(row: T, key: string): string {
    const value = (row as Record<string, unknown> | null)?.[key];
    return value == null ? "" : String(value);
  }
}
