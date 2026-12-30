import type { MarkdownConfig } from "@lezer/markdown";

const DELIMITER = { resolve: "Highlight", mark: "HighlightMark" };

/** `==highlighted==`, by the same rule as the renderer's. */
export const highlightSyntax: MarkdownConfig = {
  defineNodes: ["Highlight", "HighlightMark"],
  parseInline: [
    {
      name: "Highlight",
      parse(cx, next, pos) {
        const EQUALS = 61;
        if (next !== EQUALS || cx.char(pos + 1) !== EQUALS) return -1;
        const before = cx.slice(pos - 1, pos);
        const after = cx.slice(pos + 2, pos + 3);
        if (before === "=" || after === "=") return -1;
        return cx.addDelimiter(
          DELIMITER,
          pos,
          pos + 2,
          /^\S/.test(after),
          /\S$/.test(before),
        );
      },
      after: "Emphasis",
    },
  ],
};
