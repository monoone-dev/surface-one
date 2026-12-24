<script setup lang="ts">
import { NuxtLink } from "#components";
import { useI18n } from "#imports";
import { useCatalog, useSitePath } from "@docs/data-access";
import { groupByCategory, matches } from "@docs/model";
import { SoneIcon, SoneSearchField } from "@surface-one/vue";
import { computed, ref } from "vue";

const { current = "" } = defineProps<{ current?: string }>();

const { t } = useI18n();
const sitePath = useSitePath();
const { entries } = useCatalog();
const query = ref("");

const groups = computed(() =>
  groupByCategory(entries.filter((entry) => matches(entry.name, query.value))),
);
const category = computed(
  () => entries.find((entry) => entry.slug === current)?.category,
);
</script>

<template>
  <div class="rail">
    <p class="rail-title">
      <NuxtLink :to="sitePath('/components')">{{
        t("components.title")
      }}</NuxtLink>
      <small>{{ entries.length }}</small>
    </p>
    <SoneSearchField
      v-model="query"
      clearable
      :placeholder="t('components.filterPlaceholder')"
      :aria-label="t('components.filterLabel')"
      :clear-label="t('components.filterClear')"
    />
    <nav :aria-label="t('components.title')">
      <details
        v-for="group in groups"
        :key="group.id"
        :open="!!query || group.id === category"
      >
        <summary>
          <SoneIcon :icon="group.icon" size="sm" />
          {{ t(`components.categories.${group.id}.name`) }}
          <small>{{ group.entries.length }}</small>
          <SoneIcon icon="chevron-right" size="xs" class="rail-arrow" />
        </summary>
        <ul>
          <li v-for="entry in group.entries" :key="entry.slug">
            <NuxtLink
              :to="sitePath(`/components/${entry.slug}`)"
              :aria-current="entry.slug === current ? 'page' : undefined"
              >{{ entry.name }}</NuxtLink
            >
          </li>
        </ul>
      </details>
    </nav>
    <p v-if="groups.length === 0" class="rail-empty" role="status">
      {{ t("components.noResults", { query }) }}
    </p>
  </div>
</template>

<style scoped lang="scss">
.rail {
  display: grid;
  gap: var(--space-4);
  font-size: var(--font-size-sm);
}

.rail-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0;
  padding-inline: var(--space-2);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
}

.rail-title a {
  color: var(--text-primary);
}

small {
  color: var(--text-secondary);
  font-size: var(--font-size-xs);
  font-variant-numeric: tabular-nums;
  font-weight: var(--font-weight-normal);
}

summary {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-height: var(--space-10);
  padding-inline: var(--space-2);
  border-radius: var(--radius-sm);
  font-weight: var(--font-weight-medium);
  list-style: none;
  cursor: pointer;
}

summary::-webkit-details-marker {
  display: none;
}

summary:hover {
  background: var(--surface-hover);
}

summary small {
  margin-inline-start: auto;
}

details[open] .rail-arrow {
  transform: rotate(90deg);
}

ul {
  margin: var(--space-1) 0 var(--space-2) var(--space-4);
  padding: 0;
  border-inline-start: var(--border-width-thin) solid var(--border);
  list-style: none;
}

li a {
  display: block;
  padding: var(--space-2) var(--space-4);
  border-inline-start: var(--border-width-thick) solid transparent;
  border-start-end-radius: var(--radius-sm);
  border-end-end-radius: var(--radius-sm);
  color: var(--text-secondary);
}

li a:hover {
  background: var(--surface-hover);
  color: var(--text-primary);
}

li a[aria-current] {
  border-inline-start-color: var(--accent);
  background: var(--accent-soft);
  color: var(--accent-text);
  font-weight: var(--font-weight-medium);
}

.rail-empty {
  margin: 0;
  color: var(--text-secondary);
}
</style>
