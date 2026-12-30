<script setup lang="ts">
import { ContentRenderer, NuxtLink } from "#components";
import { createError, useI18n } from "#imports";
import {
  loadComponentDocs,
  useCatalog,
  useComponentPage,
  usePageSeo,
  usePreferences,
  useSitePath,
} from "@docs/data-access";
import { FRAMEWORKS, SITE, docsFor, installCommand } from "@docs/model";
import { CodeBlock } from "@docs/ui-code";
import { DocsShell, PageOutline, PagePager } from "@docs/ui-shell";
import { computed } from "vue";

import ApiReference from "./ApiReference.vue";
import ComponentRail from "./ComponentRail.vue";
import InlineText from "./InlineText.vue";

const { slug } = defineProps<{ slug: string }>();

const { t } = useI18n();
const sitePath = useSitePath();
const { framework, current } = usePreferences();
const { entries } = useCatalog();
const index = entries.findIndex((item) => item.slug === slug);
const entry = entries[index];

const [{ data: page }, docs] = await Promise.all([
  useComponentPage(slug),
  loadComponentDocs(slug),
]);

if (!entry || !docs || !page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Not Found",
    fatal: true,
  });
}

const pagerLink = (item: (typeof entries)[number] | undefined) =>
  item && { to: `/components/${item.slug}`, title: item.name };

const imports = computed(() => docsFor(docs, framework.value).imports);
const available = computed(() => entry.frameworks.includes(framework.value));
const outline = computed(() => [
  ...(page.value?.body.toc?.links ?? []).map(({ id, text }) => ({ id, text })),
  { id: "installation", text: t("ui.installation") },
  { id: "api", text: t("components.page.api") },
]);

usePageSeo({
  title: () => `${entry.name} — ${t("components.title")}`,
  description: () => page.value?.description ?? "",
  crumbs: () => [
    { name: t("components.title"), path: "/components" },
    { name: entry.name, path: `/components/${slug}` },
  ],
});
</script>

<template>
  <DocsShell :label="t('components.title')">
    <template #rail><ComponentRail :current="slug" /></template>

    <nav class="crumbs" :aria-label="t('a11y.breadcrumb')">
      <NuxtLink :to="sitePath('/components')">{{
        t("components.title")
      }}</NuxtLink>
      <NuxtLink :to="`${sitePath('/components')}#${entry.category}`">{{
        t(`components.categories.${entry.category}.name`)
      }}</NuxtLink>
    </nav>
    <header class="page-intro">
      <h1>{{ entry.name }}</h1>
      <p>{{ page!.description }}</p>
    </header>
    <p class="meta">
      <span
        v-for="item in FRAMEWORKS"
        :key="item.id"
        :data-missing="!entry.frameworks.includes(item.id) || undefined"
      >
        {{ item.label
        }}<span
          v-if="!entry.frameworks.includes(item.id)"
          class="visually-hidden"
        >
          ({{ t("components.page.unavailable") }})</span
        >
      </span>
      <a :href="`${SITE.storybook}${docs!.storybook}`">{{
        t("nav.storybook")
      }}</a>
      <a :href="`${SITE.repository}/tree/main/packages/angular/${slug}`">{{
        t("components.page.viewSource")
      }}</a>
    </p>

    <PageOutline :items="outline" />

    <ContentRenderer :value="page!" class="component-body" />

    <section class="setup">
      <h2 id="installation">{{ t("ui.installation") }}</h2>
      <p v-if="!available">
        {{ t("ui.missing", { name: entry.name, framework: current.label }) }}
      </p>
      <template v-else>
        <CodeBlock :code="installCommand(framework)" lang="bash" />
        <CodeBlock
          v-if="imports"
          :code="imports"
          lang="ts"
          :title="t('components.page.import')"
        />
        <InlineText
          v-if="framework === 'vue'"
          :text="t('components.page.nuxtNote')"
        />
        <InlineText
          v-if="framework === 'react'"
          :text="t('components.page.nextNote')"
        />
      </template>
    </section>

    <ApiReference v-if="available" :docs="docs!" />
    <PagePager
      :previous="pagerLink(entries[index - 1])"
      :next="pagerLink(entries[index + 1])"
    />
  </DocsShell>
</template>

<style scoped lang="scss">
.component-body :deep(:is(p, li) > a) {
  text-decoration: underline;
  text-underline-offset: var(--link-underline-offset);
}

.crumbs {
  display: flex;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
  font-size: var(--font-size-sm);
}

.crumbs a {
  color: var(--text-secondary);
}

.crumbs a:hover {
  color: var(--accent-text);
}

.crumbs a + a::before {
  content: "/";
  margin-inline-end: var(--space-2);
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-4);
  margin: var(--space-4) 0 0;
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
}

.meta [data-missing] {
  text-decoration: line-through;
}

.component-body :deep(h2),
.setup h2 {
  margin: var(--space-7) 0 var(--space-4);
  font-size: var(--font-size-2xl);
}

.component-body :deep(h2:first-child) {
  margin-top: 0;
}

.setup {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);
}

.setup h2,
.setup p {
  margin-bottom: 0;
}
</style>
