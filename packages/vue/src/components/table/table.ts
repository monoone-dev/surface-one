import {
  defineComponent,
  h,
  type PropType,
  type SlotsType,
  type VNodeChild,
} from "vue";

import { flag } from "../../utils/part";

export interface SoneTableColumn {
  readonly key: string;
  readonly header?: string;
  /** Keep the header for screen readers only. */
  readonly hideHeader?: boolean;
  readonly width?: string | null;
  readonly alignEnd?: boolean;
  /** The cell's name in the `stacked` layout; default: `header`. `""` shows none. */
  readonly label?: string | null;
  /** The header's `aria-sort`; set it on the sorted column only. */
  readonly sort?: "ascending" | "descending" | "none" | null;
}

/** `data-label`: the column's `label`, else its visible `header`. */
const cellLabel = (col: SoneTableColumn): string | undefined =>
  (col.label ?? (col.hideHeader ? null : col.header)) || undefined;

/**
 * `<sone-table>` — a data table. Columns are a prop; a cell renders the
 * `#cell-<key>="{ row }"` slot, else the row's `key` property, and a header cell the
 * `#head-<key>="{ column }"` slot, else the column's `header`.
 */
export const SoneTable = defineComponent({
  name: "SoneTable",
  props: {
    rows: { type: Array as PropType<readonly unknown[]>, required: true },
    columns: {
      type: Array as PropType<readonly SoneTableColumn[]>,
      required: true,
    },
    /** A stable key per row. */
    rowKey: {
      type: Function as PropType<(row: never, index: number) => PropertyKey>,
      default: (_row: unknown, index: number) => index,
    },
    rowClass: {
      type: Function as PropType<(row: never) => unknown>,
      default: undefined,
    },
    isSelected: {
      type: Function as PropType<(row: never) => boolean>,
      default: undefined,
    },
    caption: { type: String as PropType<string | null>, default: null },
    emptyText: { type: String as PropType<string | null>, default: null },
    /** Long cells wrap instead of being clipped, and the columns fit their content. */
    wrap: { type: Boolean, default: false },
    /**
     * In a narrow container each row becomes a card: one line per cell, named by its
     * `data-label` (the column's `label`, else its `header`).
     */
    stacked: { type: Boolean, default: false },
  },
  slots: Object as SlotsType<
    Record<`cell-${string}`, { row: never; index: number }> &
      Record<`head-${string}`, { column: SoneTableColumn }>
  >,
  setup(props, { slots }) {
    type Row = never;
    const cell = (
      row: Row,
      index: number,
      col: SoneTableColumn,
    ): VNodeChild => {
      const slot = slots[`cell-${col.key}`];
      if (slot) return slot({ row, index });
      const value = (row as Record<string, unknown> | null)?.[col.key];
      return value == null ? "" : String(value);
    };
    /** The stacked layout drops the table's CSS display, and its semantics with it. */
    const role = (name: string) => (props.stacked ? { role: name } : null);
    return () =>
      h(
        "sone-table",
        {
          "data-slot": "table-container",
          "data-wrap": flag(props.wrap),
          "data-stacked": flag(props.stacked),
        },
        h(
          "table",
          { class: "sone-table", "data-slot": "table", ...role("table") },
          [
            props.caption
              ? h(
                  "caption",
                  { class: "sone-table-caption", "data-slot": "table-caption" },
                  props.caption,
                )
              : null,
            h(
              "thead",
              { "data-slot": "table-header", ...role("rowgroup") },
              h(
                "tr",
                { "data-slot": "table-row", ...role("row") },
                props.columns.map((col) =>
                  h(
                    "th",
                    {
                      key: col.key,
                      "data-slot": "table-head",
                      scope: "col",
                      ...role("columnheader"),
                      ...(col.width && { style: { width: col.width } }),
                      ...(col.alignEnd && { class: "is-end" }),
                      ...(col.sort && { "aria-sort": col.sort }),
                    },
                    slots[`head-${col.key}`]
                      ? slots[`head-${col.key}`]!({ column: col })
                      : col.hideHeader
                        ? h("span", { class: "sr-only" }, col.header ?? "")
                        : (col.header ?? ""),
                  ),
                ),
              ),
            ),
            h("tbody", { "data-slot": "table-body", ...role("rowgroup") }, [
              props.rows.length === 0
                ? props.emptyText
                  ? h(
                      "tr",
                      {
                        class: "sone-table-empty",
                        "data-slot": "table-row",
                        ...role("row"),
                      },
                      h(
                        "td",
                        { colspan: props.columns.length, ...role("cell") },
                        props.emptyText,
                      ),
                    )
                  : null
                : props.rows.map((row, index) =>
                    h(
                      "tr",
                      {
                        key: props.rowKey(row as Row, index),
                        "data-slot": "table-row",
                        ...role("row"),
                        ...(props.rowClass && {
                          class: props.rowClass(row as Row),
                        }),
                        "data-state": props.isSelected?.(row as Row)
                          ? "selected"
                          : undefined,
                      },
                      props.columns.map((col) =>
                        h(
                          "td",
                          {
                            key: col.key,
                            "data-slot": "table-cell",
                            "data-label": props.stacked
                              ? cellLabel(col)
                              : undefined,
                            ...role("cell"),
                            ...(col.alignEnd && { class: "is-end" }),
                          },
                          [cell(row as Row, index, col)],
                        ),
                      ),
                    ),
                  ),
            ]),
          ],
        ),
      );
  },
});
