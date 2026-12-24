import {
  createElement,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
  type ReactElement,
} from "react";

export interface SoneTableColumn<Row = never> {
  readonly key: string;
  readonly header?: string;
  /** Keep the header for screen readers only. */
  readonly hideHeader?: boolean;
  readonly width?: string | null;
  readonly alignEnd?: boolean;
  /** The cell's name in the `stacked` layout; default: `header`. `""` shows none. */
  readonly label?: string | null;
  /**
   * Renders the column's cell (the twin of the Vue `#cell-<key>="{ row }"` slot);
   * without it the cell shows `String(row[key])`.
   */
  readonly cell?: (row: Row, index: number) => ReactNode;
  /** Renders the header cell's content (the twin of the Vue `#head-<key>` slot); default: `header`. */
  readonly head?: (column: SoneTableColumn<Row>) => ReactNode;
  /** The header's `aria-sort`; set it on the sorted column only. */
  readonly sort?: "ascending" | "descending" | "none" | null;
}

export interface SoneTableProps<Row> extends HTMLAttributes<HTMLElement> {
  readonly ref?: Ref<HTMLElement>;
  readonly rows: readonly Row[];
  readonly columns: readonly SoneTableColumn<Row>[];
  /** A stable key per row; default: its index. */
  readonly rowKey?: (row: Row, index: number) => string | number;
  /** A class name per row. */
  readonly rowClass?: (row: Row) => string | undefined;
  /** Marks a row `data-state="selected"`. */
  readonly isSelected?: (row: Row) => boolean;
  readonly caption?: string | null;
  /** The one row shown when there are no rows. */
  readonly emptyText?: string | null;
  /** Long cells wrap instead of being clipped, and the columns fit their content. */
  readonly wrap?: boolean;
  /**
   * In a narrow container each row becomes a card: one line per cell, named by its
   * `data-label` (the column's `label`, else its `header`).
   */
  readonly stacked?: boolean;
}

/** `data-label`: the column's `label`, else its visible `header`. */
const cellLabel = <Row,>(col: SoneTableColumn<Row>): string | undefined =>
  (col.label ?? (col.hideHeader ? null : col.header)) || undefined;

const byIndex = (_row: unknown, index: number) => index;

function cellOf<Row>(
  row: Row,
  index: number,
  col: SoneTableColumn<Row>,
): ReactNode {
  if (col.cell) return col.cell(row, index);
  const value = (row as Record<string, unknown> | null)?.[col.key];
  return value == null ? "" : String(value);
}

/**
 * `<sone-table>` — a data table. Columns are a prop; a cell renders the column's
 * `cell(row, index)` render prop, else the row's `key` property:
 *
 *   <SoneTable rows={notes} columns={[
 *     { key: "title", header: "Title" },
 *     { key: "folder", header: "Folder", cell: (note) => <SoneBadge>{note.folder}</SoneBadge> },
 *   ]} />
 */
export function SoneTable<Row>({
  rows,
  columns,
  rowKey = byIndex,
  rowClass,
  isSelected,
  caption = null,
  emptyText = null,
  wrap = false,
  stacked = false,
  ...rest
}: SoneTableProps<Row>): ReactElement {
  /** The stacked layout drops the table's CSS display, and its semantics with it. */
  const role = (name: string) => (stacked ? name : undefined);
  return createElement(
    "sone-table",
    {
      "data-slot": "table-container",
      "data-wrap": wrap ? "" : undefined,
      "data-stacked": stacked ? "" : undefined,
      ...rest,
    },
    <table className="sone-table" data-slot="table" role={role("table")}>
      {caption ? (
        <caption className="sone-table-caption" data-slot="table-caption">
          {caption}
        </caption>
      ) : null}
      <thead data-slot="table-header" role={role("rowgroup")}>
        <tr data-slot="table-row" role={role("row")}>
          {columns.map((col) => (
            <th
              key={col.key}
              data-slot="table-head"
              scope="col"
              role={role("columnheader")}
              style={col.width ? { width: col.width } : undefined}
              className={col.alignEnd ? "is-end" : undefined}
              aria-sort={col.sort ?? undefined}
            >
              {col.head ? (
                col.head(col)
              ) : col.hideHeader ? (
                <span className="sr-only">{col.header ?? ""}</span>
              ) : (
                (col.header ?? "")
              )}
            </th>
          ))}
        </tr>
      </thead>
      <tbody data-slot="table-body" role={role("rowgroup")}>
        {rows.length === 0 ? (
          emptyText ? (
            <tr
              className="sone-table-empty"
              data-slot="table-row"
              role={role("row")}
            >
              <td colSpan={columns.length} role={role("cell")}>
                {emptyText}
              </td>
            </tr>
          ) : null
        ) : (
          rows.map((row, index) => (
            <tr
              key={rowKey(row, index)}
              data-slot="table-row"
              role={role("row")}
              className={rowClass?.(row)}
              data-state={isSelected?.(row) ? "selected" : undefined}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  data-slot="table-cell"
                  role={role("cell")}
                  data-label={stacked ? cellLabel(col) : undefined}
                  className={col.alignEnd ? "is-end" : undefined}
                >
                  {cellOf(row, index, col)}
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>,
  );
}
