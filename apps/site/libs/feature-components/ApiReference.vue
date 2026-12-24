<script setup lang="ts">
import { useI18n } from "#imports";
import { usePreferences } from "@docs/data-access";
import { matches, type ComponentDocs } from "@docs/model";
import { SoneSearchField } from "@surface-one/vue";
import { computed, ref } from "vue";

import InlineText from "./InlineText.vue";

const { docs } = defineProps<{ docs: ComponentDocs }>();

const { t } = useI18n();
const { framework } = usePreferences();
const query = ref("");

const reactLike = computed(
  () => framework.value === "react" || framework.value === "react-native",
);
const all = computed(() => {
  if (framework.value === "react-native") {
    return docs.react.parts.filter((part) =>
      docs.native.names.includes(part.name),
    );
  }

  return reactLike.value ? docs.react.parts : docs.angular.parts;
});
const note = computed(() => {
  if (framework.value === "vue") return t("ui.apiVue");

  return framework.value === "react-native" && all.value.length
    ? t("ui.apiNative")
    : "";
});
const parts = computed(() =>
  all.value.filter((part) =>
    [
      part.name,
      part.selector,
      ...[...part.props, ...part.events].map((member) => member.name),
    ].some((text) => matches(text, query.value)),
  ),
);
</script>

<template>
  <section class="api">
    <div class="api-head">
      <h2 id="api">{{ t("components.page.api") }}</h2>
      <SoneSearchField
        v-model="query"
        clearable
        :placeholder="t('ui.apiFilter')"
        :aria-label="t('ui.apiFilter')"
        :clear-label="t('components.filterClear')"
      />
    </div>
    <InlineText v-if="note" class="api-note" :text="note" />
    <article v-for="part in parts" :key="part.name" class="part">
      <h3 :id="part.name.toLowerCase()">{{ part.name }}</h3>
      <code v-if="part.selector" class="part-selector">{{
        part.selector
      }}</code>
      <InlineText v-if="part.description" :text="part.description" />
      <template
        v-for="list in [
          { title: t('components.page.inputs'), members: part.props },
          { title: t('components.page.outputs'), members: part.events },
        ]"
        :key="list.title"
      >
        <template v-if="list.members.length">
          <h4>{{ list.title }}</h4>
          <dl>
            <div v-for="member in list.members" :key="member.name">
              <dt>
                <code>{{ member.name }}</code>
                <small v-if="member.required">{{
                  t("components.page.required")
                }}</small>
                <small v-if="member.model">{{
                  t("components.page.twoWay")
                }}</small>
              </dt>
              <dd>
                <code>{{ member.type }}</code>
                <span v-if="member.default" class="part-default"
                  >{{ t("components.page.default") }}:
                  <code>{{ member.default }}</code></span
                >
                <InlineText
                  v-if="member.description"
                  :text="member.description"
                />
              </dd>
            </div>
          </dl>
        </template>
      </template>
    </article>
    <p v-if="parts.length === 0 && query" role="status">
      {{ t("ui.apiEmpty", { query }) }}
    </p>
  </section>
</template>

<style scoped lang="scss">
.api {
  margin-top: var(--space-7);
}

.api-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}

h2 {
  margin: 0;
  font-size: var(--font-size-2xl);
}

.api-note {
  color: var(--text-secondary);
}

.part {
  padding-block: var(--space-5);
  border-top: var(--border-width-thin) solid var(--border);
}

h3 {
  margin: 0 0 var(--space-1);
  color: var(--accent-text);
  font-family: var(--font-mono);
  font-size: var(--font-size-base);
  letter-spacing: normal;
}

h4 {
  margin: var(--space-4) 0 var(--space-2);
  font-size: var(--font-size-sm);
}

.part-selector {
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
}

dl {
  margin: 0;
  font-size: var(--font-size-sm);
}

dl > div {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 3fr);
  gap: var(--space-1) var(--space-4);
  padding-block: var(--space-3);
  border-top: var(--border-width-thin) solid var(--border);
}

dt code {
  background: none;
  font-weight: var(--font-weight-medium);
}

dd {
  margin: 0;
}

small,
.part-default {
  margin-inline-start: var(--space-2);
  color: var(--text-secondary);
}

@media (width < 740px) {
  dl > div {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
