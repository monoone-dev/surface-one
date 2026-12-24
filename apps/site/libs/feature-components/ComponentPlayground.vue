<script setup lang="ts">
import { useI18n } from "#imports";
import {
  loadComponentDocs,
  useCatalog,
  usePreferences,
} from "@docs/data-access";
import { docsFor } from "@docs/model";
import { CodeBlock } from "@docs/ui-code";
import {
  SoneDialog,
  SoneDialogHeader,
  SoneDialogTitle,
  SoneIcon,
} from "@surface-one/vue";
import { computed, ref } from "vue";

import { loadDemo } from "./demos";

const { slug } = defineProps<{ slug: string }>();

const { t } = useI18n();
const { entries } = useCatalog();
const { framework, current } = usePreferences();
const run = ref(0);
const expanded = ref(false);

const [Demo, docs] = await Promise.all([
  loadDemo(slug),
  loadComponentDocs(slug),
]);

const name = entries.find((entry) => entry.slug === slug)?.name ?? slug;
const source = computed(() => {
  const sample = docs && docsFor(docs, framework.value);

  return sample ? (sample.source ?? sample.imports) : null;
});
const file = computed(() => `${slug}.${current.value.extension}`);
</script>

<template>
  <div class="playground">
    <div class="live">
      <div class="live-bar">
        <strong>{{ t("a11y.preview") }}</strong>
        <button
          type="button"
          class="tool"
          :aria-label="t('ui.reset')"
          @click="run++"
        >
          <SoneIcon icon="refresh" size="sm" />
        </button>
        <button
          type="button"
          class="tool"
          :aria-label="t('ui.expand')"
          @click="expanded = true"
        >
          <SoneIcon icon="zoom-in" size="sm" />
        </button>
      </div>
      <div class="live-stage dots">
        <div class="live-content">
          <component :is="Demo" v-if="Demo && !expanded" :key="run" />
        </div>
      </div>
    </div>
    <div class="sample">
      <CodeBlock
        v-if="source"
        fill
        collapsible
        :code="source"
        :lang="current.lang"
        :title="file"
      />
      <p v-else class="sample-empty">
        {{ t("ui.missing", { name, framework: current.label }) }}
      </p>
    </div>
  </div>
  <p v-if="framework !== 'vue' && framework !== 'react-native'" class="same">
    {{ t("ui.samePreview", { framework: current.label }) }}
  </p>

  <SoneDialog v-if="expanded" size="xl" @dismiss="expanded = false">
    <SoneDialogHeader as="header">
      <SoneDialogTitle>{{
        t("a11y.preview")
      }}</SoneDialogTitle></SoneDialogHeader
    >
    <div class="live-stage dots">
      <div class="live-content"><component :is="Demo" v-if="Demo" /></div>
    </div>
  </SoneDialog>
</template>

<style scoped lang="scss">
.playground {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  overflow: clip;
  border: var(--border-width-thin) solid var(--border-strong);
  border-radius: var(--radius-xl);
}

.live,
.sample {
  min-width: 0;
}

.live {
  display: flex;
  flex-direction: column;
}

.sample {
  border-inline-start: var(--border-width-thin) solid var(--border);
  background: var(--surface-hover);
}

.sample-empty {
  margin: 0;
  padding: var(--space-5);
}

.live-bar {
  display: flex;
  align-items: center;
  min-height: var(--space-7);
  padding-inline: var(--space-4) var(--space-2);
  border-bottom: var(--border-width-thin) solid var(--border);
  font-size: var(--font-size-sm);
}

.live-bar strong {
  margin-inline-end: auto;
  font-weight: var(--font-weight-medium);
}

.live-stage {
  display: grid;
  flex: 1;
  align-items: center;
  min-width: 0;
  min-height: 22rem;
  padding: var(--space-5);
  overflow: auto;
}

.live-content {
  display: grid;
  gap: var(--space-4);
  min-width: 0;
  padding: var(--space-4);
  border-radius: var(--radius-lg);
  background: var(--surface-base);
}

.same {
  margin: var(--space-3) 0 0;
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
}

@media (width < 1200px) {
  .playground {
    grid-template-columns: minmax(0, 1fr);
  }

  .sample {
    border-inline-start: 0;
    border-top: var(--border-width-thin) solid var(--border);
  }
}
</style>
