<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue";
import {
  SoneButton,
  SoneIcon,
  SoneMarkdownEditor,
  SoneSegmented,
} from "@surface-one/vue";

import { type Doc, type DocView, DOCS, VIEWS } from "../data/editor";

const docs = ref<readonly Doc[]>(DOCS);
const activeId = ref(DOCS[0].id);
const view = ref<DocView>("live");
const saving = ref(false);
let saveTimer: ReturnType<typeof setTimeout> | null = null;

const active = computed(() => docs.value.find((d) => d.id === activeId.value)!);
const words = computed(
  () => active.value.body.split(/\s+/).filter((w) => /\w/.test(w)).length,
);
const readingTime = computed(() => Math.max(1, Math.round(words.value / 200)));
const saveText = computed(() =>
  saving.value ? "Saving…" : `Saved · ${active.value.edited}`,
);

onBeforeUnmount(() => {
  if (saveTimer !== null) clearTimeout(saveTimer);
});

function create(): void {
  const id = `doc-${docs.value.length + 1}`;
  docs.value = [{ id, title: "", body: "", edited: "just now" }, ...docs.value];
  activeId.value = id;
  view.value = "live";
}

function patch(change: Partial<Doc>): void {
  const id = activeId.value;
  docs.value = docs.value.map((d) =>
    d.id === id ? { ...d, ...change, edited: "just now" } : d,
  );
  // A debounced autosave: a real app sends the draft to its API here.
  saving.value = true;
  if (saveTimer !== null) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = null;
    saving.value = false;
  }, 700);
}
</script>

<template>
  <div class="editor-app">
    <nav class="docs" aria-label="Notes">
      <div class="docs-head">
        <h2>Notes</h2>
        <SoneButton
          variant="ghost"
          size="icon-sm"
          type="button"
          aria-label="New note"
          @click="create"
        >
          <SoneIcon icon="note-add" />
        </SoneButton>
      </div>
      <ul>
        <li v-for="d in docs" :key="d.id">
          <button
            type="button"
            class="doc"
            :aria-current="activeId === d.id ? 'true' : undefined"
            @click="activeId = d.id"
          >
            <SoneIcon icon="document" size="sm" />
            <span class="doc-text">
              <span class="doc-title">{{ d.title || "Untitled" }}</span>
              <span class="doc-meta">{{ d.edited }}</span>
            </span>
          </button>
        </li>
      </ul>
    </nav>

    <section class="doc-pane" aria-label="Note">
      <div class="doc-bar">
        <span class="doc-status" role="status">{{ saveText }}</span>
        <span>{{ words }} words · {{ readingTime }} min read</span>
        <SoneSegmented
          v-model="view"
          size="sm"
          aria-label="View"
          :options="VIEWS"
        />
      </div>

      <div class="doc-page">
        <label class="sr-only" for="editor-title">Title</label>
        <input
          id="editor-title"
          class="title"
          type="text"
          placeholder="Untitled"
          :value="active.title"
          @input="patch({ title: ($event.target as HTMLInputElement).value })"
        />
        <!-- The key gives every note an editor, and so an undo history, of its own. -->
        <SoneMarkdownEditor
          :key="activeId"
          class="editor"
          appearance="bare"
          aria-label="Note text"
          placeholder="Write, or start a line with # or -"
          :toolbar="view === 'read' ? 'none' : 'full'"
          toolbar-placement="dock"
          :live="view !== 'source'"
          :mode="view === 'read' ? 'preview' : 'edit'"
          :tabs="false"
          :focus-frame="false"
          :model-value="active.body"
          @update:model-value="patch({ body: $event })"
        />
      </div>
    </section>
  </div>
</template>

<style scoped src="../styles/editor.css"></style>
