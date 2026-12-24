<script setup lang="ts">
import { NuxtLink } from "#components";
import { useI18n, useRoute, useRouter } from "#imports";
import {
  useCatalog,
  useComponentSummaries,
  usePageSeo,
  usePreferences,
  useSitePath,
} from "@docs/data-access";
import { groupByCategory, matches } from "@docs/model";
import { DocsShell } from "@docs/ui-shell";
import { SoneSearchField } from "@surface-one/vue";
import { computed, onMounted, ref, watch } from "vue";

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const sitePath = useSitePath();
const { entries, groups: allGroups } = useCatalog();
const { framework, current } = usePreferences();
const query = ref("");

const { data: summaries } = await useComponentSummaries();

const groups = computed(() =>
  groupByCategory(entries.filter((entry) => matches(entry.name, query.value))),
);
const total = computed(() =>
  groups.value.reduce((sum, group) => sum + group.entries.length, 0),
);

onMounted(() => {
  if (typeof route.query.q === "string") query.value = route.query.q;

  watch(query, (q) =>
    router.replace({ query: q ? { q } : {}, hash: route.hash }),
  );
});

usePageSeo({
  title: () => t("components.title"),
  description: () => t("components.description"),
});
</script>

<template>
  <DocsShell :label="t('components.title')">
    <template #rail>
      <nav class="jump" :aria-label="t('a11y.sectionNav')">
        <a v-for="group in allGroups" :key="group.id" :href="`#${group.id}`"
          >{{ t(`components.categories.${group.id}.name`) }}
          <small>{{ group.entries.length }}</small></a
        >
      </nav>
    </template>

    <header class="page-intro">
      <h1>{{ t("components.title") }}</h1>
      <p>{{ t("components.lead") }}</p>
    </header>
    <div class="filter">
      <SoneSearchField
        v-model="query"
        clearable
        :placeholder="t('components.filterPlaceholder')"
        :aria-label="t('components.filterLabel')"
        :clear-label="t('components.filterClear')"
      />
      <p role="status">
        {{
          total
            ? t("components.count", { count: total })
            : t("components.noResults", { query })
        }}
      </p>
    </div>

    <section
      v-for="group in groups"
      :key="group.id"
      :aria-labelledby="group.id"
    >
      <h2 :id="group.id">{{ t(`components.categories.${group.id}.name`) }}</h2>
      <p class="group-lead">
        {{ t(`components.categories.${group.id}.description`) }}
      </p>
      <ul>
        <li v-for="entry in group.entries" :key="entry.slug">
          <NuxtLink :to="sitePath(`/components/${entry.slug}`)">{{
            entry.name
          }}</NuxtLink>
          <p>{{ summaries?.[entry.slug] }}</p>
          <small v-if="!entry.frameworks.includes(framework)">{{
            t("ui.missing", { name: entry.name, framework: current.label })
          }}</small>
        </li>
      </ul>
    </section>
  </DocsShell>
</template>

<style scoped lang="scss">
.jump {
  display: grid;
  font-size: var(--font-size-sm);
}

.jump a {
  display: flex;
  justify-content: space-between;
  padding: var(--space-2);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
}

.jump a:hover {
  background: var(--surface-hover);
  color: var(--text-primary);
}

.filter {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4);
  margin-top: var(--space-5);
}

.filter p,
.group-lead {
  margin: 0;
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
}

h2 {
  margin: var(--space-7) 0 var(--space-1);
  font-size: var(--font-size-2xl);
}

ul {
  margin: var(--space-4) 0 0;
  padding: 0;
  list-style: none;
}

li {
  display: grid;
  grid-template-columns: 12.5rem minmax(0, 1fr);
  gap: var(--space-1) var(--space-4);
  padding-block: var(--space-3);
  border-top: var(--border-width-thin) solid var(--border);
}

li a {
  font-weight: var(--font-weight-medium);
}

li a:hover {
  text-decoration: underline;
  text-underline-offset: var(--link-underline-offset);
}

li p {
  margin: 0;
  color: var(--text-secondary);
}

li small {
  grid-column: 2;
  color: var(--text-secondary);
}

@media (width < 740px) {
  li {
    grid-template-columns: minmax(0, 1fr);
  }

  li small {
    grid-column: 1;
  }
}
</style>
