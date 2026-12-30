<script setup lang="ts">
import { provide, ref } from "vue";
import {
  SONE_MERMAID,
  SoneField,
  SoneFieldLabel,
  SoneMarkdown,
  SoneMarkdownEditor,
} from "@surface-one/vue";

// Usually set once for the app: provideSoneMermaid(app, () => import("mermaid"))
provide(SONE_MERMAID, () => import("mermaid"));

const note = ref(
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

const draft = ref(
  "## Follow-ups\n\n1. Leo shares the rollout plan\n2. Ada books the review\n\n```mermaid\nflowchart LR\n    Plan --> Review --> Ship\n```\n\nSelect text and press **⌘B** to bold it.",
);

const lecture = [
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

const release = ref(
  [
    "## Release notes",
    "",
    "Click anywhere and type: the markup stays *rendered* around the ==caret==.",
    "",
    "- [x] Colour the code",
    "- [ ] Edit a table cell in place",
    "",
    "> [!tip] Callouts",
    "> `note`, `tip`, `important`, `warning` and `caution`.",
    "",
    "```ts",
    "const retry = async (key: string) => {",
    "  return charge({ key, attempts: 3 }); // same key",
    "};",
    "```",
    "",
    "| Step | Owner |",
    "| --- | --- |",
    "| Rollout plan | Leo |",
    "| Review | Ada |",
  ].join("\n"),
);
</script>

<template>
  <div class="demo-stack" style="max-width: 680px; width: 100%">
    <SoneField>
      <SoneFieldLabel for="markdown-source">Markdown</SoneFieldLabel>
      <textarea id="markdown-source" v-model="note" rows="6"></textarea>
    </SoneField>
    <SoneMarkdown data-testid="markdown-reference-preview" :source="note" />
    <SoneMarkdownEditor
      v-model="draft"
      aria-label="Meeting note"
      placeholder="Write in markdown…"
      :min-rows="5"
    />
    <SoneMarkdownEditor
      v-model="release"
      live
      aria-label="Release notes"
      placeholder="Write in markdown…"
      :tabs="false"
    />
    <SoneMarkdown data-testid="markdown-diagrams" :source="lecture" />
  </div>
</template>
