<script setup lang="ts">
import { useI18n } from "#imports";
import { useClipboard } from "@vueuse/core";
import { SoneIcon } from "@surface-one/vue";
import { computed, ref } from "vue";

import { highlight } from "./highlight";

const {
  code,
  lang = "",
  title = "",
  fill = false,
  collapsible = false,
} = defineProps<{
  code: string;
  lang?: string;
  title?: string;
  fill?: boolean;
  collapsible?: boolean;
}>();

const { t } = useI18n();
const { copy, copied } = useClipboard({ legacy: true });
const open = ref(false);

const source = computed(() => code.replace(/\n$/, ""));
const html = computed(() => highlight(source.value, lang));
const long = computed(
  () => collapsible && source.value.split("\n").length > 16,
);
const oneLine = computed(() => !title && !source.value.includes("\n"));
const label = computed(() => title || t("a11y.codeSample", { lang }));
</script>

<template>
  <div
    class="code"
    :data-fill="fill || undefined"
    :data-inline="oneLine || undefined"
  >
    <div class="code-bar">
      <strong v-if="!oneLine">{{ title || lang }}</strong>
      <button type="button" class="code-copy" @click="copy(source)">
        <SoneIcon :icon="copied ? 'check' : 'copy'" size="sm" />
        <span aria-live="polite">{{
          copied ? t("a11y.copied") : t("ui.copy")
        }}</span>
        <span class="visually-hidden">{{ label }}</span>
      </button>
    </div>
    <pre
      tabindex="0"
      role="group"
      :aria-label="label"
      :data-open="open || !long || undefined"
    ><code
      v-if="html"
      v-html="html"
    /><code v-else>{{ source }}</code></pre>
    <button
      v-if="long"
      type="button"
      class="code-more"
      :aria-expanded="open"
      @click="open = !open"
    >
      <SoneIcon :icon="open ? 'chevron-up' : 'chevron-down'" size="sm" />
      {{ open ? t("ui.showLess") : t("ui.showAll") }}
    </button>
  </div>
</template>

<style scoped lang="scss">
.code {
  display: flex;
  flex-direction: column;
  min-width: 0;
  border: var(--border-width-thin) solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface-hover);
}

.code[data-inline] {
  flex-direction: row-reverse;
  align-items: center;
  justify-content: space-between;
  padding-inline-end: var(--space-2);
}

.code[data-fill] {
  height: 100%;
  border: 0;
  border-radius: 0;
}

.code-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  min-height: var(--space-7);
  padding-inline: var(--space-4) var(--space-2);
  border-bottom: var(--border-width-thin) solid var(--border);
  font-size: var(--font-size-sm);
}

.code[data-inline] .code-bar {
  flex: none;
  min-height: 0;
  padding: 0;
  border: 0;
}

.code[data-fill] .code-bar {
  background: var(--surface-base);
}

.code-bar strong {
  min-width: 0;
  font-weight: var(--font-weight-medium);
  overflow-wrap: anywhere;
}

.code-copy,
.code-more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: var(--shell-footer-btn);
  padding-inline: var(--space-2);
  border: 0;
  border-radius: var(--radius-sm);
  background: none;
  color: var(--text-secondary);
  font: inherit;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
}

.code-copy:hover,
.code-more:hover {
  color: var(--accent-text);
}

.code-more {
  border-top: var(--border-width-thin) solid var(--border);
  border-radius: 0;
  color: var(--text-primary);
}

pre {
  flex: 1;
  min-width: 0;
  margin: 0;
  padding: var(--space-4);
  overflow: auto;
  border: 0;
  background: none;
  color: var(--text-primary);
  font-family: var(--font-mono);
  font-size: var(--font-size-sm);
  line-height: var(--leading-relaxed);
  tab-size: 2;
}

pre:not([data-open]) {
  max-height: 22rem;
  overflow: hidden;
}

.code[data-fill] pre {
  max-height: 38rem;
}

.code[data-fill] pre:not([data-open]) {
  max-height: 22rem;
}
</style>
