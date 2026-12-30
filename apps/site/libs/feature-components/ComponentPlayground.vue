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
  SoneTabsList,
  SoneTabsTrigger,
} from "@surface-one/vue";
import { computed, ref, useId } from "vue";

import { loadDemo } from "./demos";

const TABS = [
  { value: "component", label: "ui.componentTab" },
  { value: "code", label: "ui.codeTab" },
] as const;

const { slug } = defineProps<{ slug: string }>();

const { t } = useI18n();
const { entries } = useCatalog();
const { framework, current } = usePreferences();
const id = useId();
const tab = ref<(typeof TABS)[number]["value"]>("component");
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
    <div class="bar">
      <SoneTabsList role="tablist" :aria-label="name">
        <SoneTabsTrigger
          v-for="item in TABS"
          :id="`${id}-${item.value}-tab`"
          :key="item.value"
          role="tab"
          :active="tab === item.value"
          :aria-selected="tab === item.value"
          :aria-controls="`${id}-${item.value}`"
          @click="tab = item.value"
        >
          {{ t(item.label) }}
        </SoneTabsTrigger>
      </SoneTabsList>
      <div v-show="tab === 'component'" class="tools">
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
    </div>
    <!-- Both stay rendered: the demo keeps its state, and the code is in the prerendered page. -->
    <div
      v-show="tab === 'component'"
      :id="`${id}-component`"
      class="live-stage dots"
      role="tabpanel"
      :aria-labelledby="`${id}-component-tab`"
    >
      <div class="live-content">
        <component :is="Demo" v-if="Demo && !expanded" :key="run" />
      </div>
    </div>
    <div
      v-show="tab === 'code'"
      :id="`${id}-code`"
      class="sample"
      role="tabpanel"
      :aria-labelledby="`${id}-code-tab`"
    >
      <CodeBlock
        v-if="source"
        fill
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
  overflow: clip;
  border: var(--border-width-thin) solid var(--border-strong);
  border-radius: var(--radius-xl);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-2);
  border-bottom: var(--border-width-thin) solid var(--border);
}

.tools {
  display: flex;
}

.sample {
  min-height: 22rem;
  background: var(--surface-hover);
}

.sample-empty {
  margin: 0;
  padding: var(--space-5);
}

.live-stage {
  display: grid;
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
</style>
