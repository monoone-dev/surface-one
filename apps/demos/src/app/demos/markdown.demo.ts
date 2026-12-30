import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import {
  SoneFieldDirective,
  SoneFieldLabelDirective,
} from "@surface-one/angular/input";
import {
  SoneMarkdownComponent,
  SoneMarkdownEditorComponent,
  provideSoneMermaid,
} from "@surface-one/angular/markdown";
import { SoneSegmentedComponent } from "@surface-one/angular/segmented";

const TEMPLATE = `<div class="demo-stack" style="max-width: 680px; width: 100%">
  <sone-segmented ariaLabel="View" [options]="views" [(value)]="view" />
  <sone-markdown-editor
    [live]="view() !== 'source'"
    [mode]="view() === 'read' ? 'preview' : 'edit'"
    ariaLabel="Release notes"
    placeholder="Write in markdown…"
    [tabs]="false"
    [(value)]="release"
  />
  <div soneField>
    <label soneFieldLabel for="markdown-source">Markdown</label>
    <textarea
      #sourceInput
      id="markdown-source"
      rows="6"
      [value]="note()"
      (input)="note.set(sourceInput.value)"
    ></textarea>
  </div>
  <sone-markdown data-testid="markdown-reference-preview" [source]="note()" />
  <sone-markdown data-testid="markdown-diagrams" [source]="lecture" />
</div>`;

export const code = TEMPLATE;

@Component({
  selector: "docs-markdown-demo",
  imports: [
    SoneFieldDirective,
    SoneFieldLabelDirective,
    SoneMarkdownComponent,
    SoneMarkdownEditorComponent,
    SoneSegmentedComponent,
  ],
  // Usually set once for the app; see “Diagrams” on the Markdown page.
  providers: [provideSoneMermaid(() => import("mermaid"))],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: TEMPLATE,
})
export default class MarkdownDemo {
  readonly note = signal(
    [
      "**Planning sync** with Ada Park and Leo Ruiz.",
      "",
      "- Cut the onboarding checklist to *five* steps",
      "- Ship it behind the `short-onboarding` flag",
      "",
      "- [x] Draft the invite copy",
      "- [ ] Legal review by Friday",
      "",
      "[Guide][ref]",
      "",
      '[ref]: https://example.invalid/one "Guide one"',
    ].join("\n"),
  );

  /** Edited in place, as its markdown, or only read. */
  readonly view = signal("live");
  readonly views = [
    { value: "live", label: "Live" },
    { value: "source", label: "Source" },
    { value: "read", label: "Read" },
  ];

  readonly release = signal(
    [
      "## Release notes",
      "",
      "Click anywhere and type. The text looks finished **while you write**, and the markup only shows under the ==caret==.",
      "",
      "- [x] Colour the code",
      "- [ ] Tick this task with a click",
      "- [ ] Press Enter here, then Tab to indent",
      "",
      "> [!tip] Start a line with one of these and a space",
      "> `#` heading, `-` list, `1.` numbered list, `- [ ]` task, `>` quote",
      "",
      "### Code",
      "",
      "Change the language after the fence and the colours follow.",
      "",
      "```ts",
      "export async function retry(key: string, times = 3) {",
      "  return charge({ key, attempts: times }); // same key",
      "}",
      "```",
      "",
      "```python",
      "def total(prices: list[float]) -> float:",
      "    return round(sum(prices), 2)",
      "```",
      "",
      "### Table",
      "",
      "Click a cell to edit it. **Tab** moves on, **Escape** shows the source.",
      "",
      "| Step | Owner | Status |",
      "| --- | --- | ---: |",
      "| Rollout plan | Leo | done |",
      "| Review | Ada | ==open== |",
      "",
      "1. First, with a [link](https://example.com) and ~~old text~~",
      "2. Second",
      "   - Nested once",
      "",
      "> A quote keeps its bar",
      "> on every line.",
    ].join("\n"),
  );

  readonly lecture = [
    "### Lecture notes: retrying a payment",
    "",
    "A slow answer is not a failed one, so the retry carries the same key.",
    "",
    "```mermaid",
    "flowchart TD",
    '    A["Customer pays"] --> B{"Provider answers?"}',
    '    B -->|"in time"| C["One charge"]',
    '    B -->|"too slow"| D["Retry with the same key"]',
    "    D --> C",
    "```",
    "",
    "```mermaid",
    "sequenceDiagram",
    "    participant C as Checkout",
    "    participant P as Provider",
    "    C->>P: charge, key 42",
    "    Note over P: slow, not dead",
    "    C->>P: retry, key 42",
    "    P-->>C: one charge",
    "```",
    "",
    "```mermaid",
    "mindmap",
    "  root((Safe retries))",
    "    Idempotency",
    "      One key per purchase",
    "      Provider remembers it",
    "    Timeouts",
    "      Slow is not failed",
    "    Checks",
    "      Daily report",
    "```",
    "",
    "```mermaid",
    "timeline",
    "    title Rollout",
    "    Week 1 : Keys in checkout",
    "    Week 2 : Provider stores them",
    "    Week 3 : Retries switched on",
    "```",
    "",
    "A diagram with a mistake keeps its source:",
    "",
    "```mermaid",
    "flowchart LR",
    "    A[Charge --> B[Done]",
    "```",
    "",
    "Charts of numbers are not drawn:",
    "",
    "```mermaid",
    "gantt",
    "    title Rollout",
    "    section Work",
    "    Keys :a1, 2026-11-30, 5d",
    "```",
  ].join("\n");
}
