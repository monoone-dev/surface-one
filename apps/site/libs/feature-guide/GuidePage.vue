<script setup lang="ts">
import { ContentRenderer, NuxtLink } from "#components";
import { createError, useI18n } from "#imports";
import {
  useGuideList,
  useGuidePage,
  usePageSeo,
  useSitePath,
} from "@docs/data-access";
import { DocsShell, PageOutline, PagePager } from "@docs/ui-shell";
import { computed } from "vue";

const { slug } = defineProps<{ slug: string }>();

const { t } = useI18n();
const sitePath = useSitePath();
const [{ data: page }, { data: guides }] = await Promise.all([
  useGuidePage(slug),
  useGuideList(),
]);

if (!page.value)
  throw createError({
    statusCode: 404,
    statusMessage: "Not Found",
    fatal: true,
  });

const index = computed(() =>
  guides.value.findIndex((guide) => guide.path === `/guide/${slug}`),
);
const link = (offset: number) => {
  const guide = guides.value[index.value + offset];

  return guide && { to: guide.path, title: guide.title };
};
const outline = computed(() =>
  (page.value?.body.toc?.links ?? []).map(({ id, text }) => ({ id, text })),
);

usePageSeo({
  title: () => `${page.value?.title} — ${t("guide.title")}`,
  description: () => page.value?.description ?? "",
  crumbs: () => [
    { name: t("guide.title"), path: "/guide/introduction" },
    { name: page.value?.title ?? "", path: `/guide/${slug}` },
  ],
});
</script>

<template>
  <DocsShell :label="t('guide.title')">
    <template #rail>
      <nav class="chapters" :aria-label="t('guide.title')">
        <NuxtLink
          v-for="guide in guides"
          :key="guide.path"
          :to="sitePath(guide.path)"
          :aria-current="guide.path === `/guide/${slug}` ? 'page' : undefined"
          >{{ guide.title }}</NuxtLink
        >
      </nav>
    </template>

    <header class="page-intro">
      <h1>{{ page!.title }}</h1>
      <p>{{ page!.description }}</p>
    </header>
    <PageOutline v-if="outline.length > 1" :items="outline" />
    <ContentRenderer :value="page!" class="reading" />
    <PagePager :previous="link(-1)" :next="link(1)" />
  </DocsShell>
</template>

<style scoped lang="scss">
.chapters {
  display: grid;
  font-size: var(--font-size-sm);
}

.chapters a {
  padding: var(--space-2) var(--space-3);
  border-inline-start: var(--border-width-thick) solid var(--border);
  color: var(--text-secondary);
}

.chapters a:hover {
  background: var(--surface-hover);
  color: var(--text-primary);
}

.chapters a[aria-current] {
  border-inline-start-color: var(--accent);
  background: var(--accent-soft);
  color: var(--accent-text);
  font-weight: var(--font-weight-medium);
}
</style>
