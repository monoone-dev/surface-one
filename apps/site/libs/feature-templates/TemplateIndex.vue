<script setup lang="ts">
import { NuxtLink } from "#components";
import { useI18n } from "#imports";
import { usePageSeo, useSitePath } from "@docs/data-access";
import { TEMPLATES } from "@docs/model";

import TemplateThumb from "./TemplateThumb.vue";

const { t } = useI18n();
const sitePath = useSitePath();

usePageSeo({
  title: () => t("templates.title"),
  description: () => t("templates.description"),
});
</script>

<template>
  <main id="main" class="page" tabindex="-1">
    <header class="page-intro">
      <h1>{{ t("templates.title") }}</h1>
      <p>{{ t("templates.lead") }}</p>
    </header>
    <ul>
      <li v-for="slug in TEMPLATES" :key="slug">
        <TemplateThumb :slug="slug" />
        <h2>
          <NuxtLink :to="sitePath(`/templates/${slug}`)">{{
            t(`templates.items.${slug}.title`)
          }}</NuxtLink>
        </h2>
        <p>{{ t(`templates.items.${slug}.description`) }}</p>
      </li>
    </ul>
  </main>
</template>

<style scoped lang="scss">
ul {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-7) var(--space-6);
  margin: var(--space-7) 0 0;
  padding: 0;
  list-style: none;
}

li {
  position: relative;
}

h2 {
  margin: var(--space-4) 0 var(--space-1);
  font-size: var(--font-size-xl);
}

h2 a::after {
  content: "";
  position: absolute;
  inset: 0;
}

p {
  margin: 0;
  color: var(--text-secondary);
}

@media (width < 1000px) {
  ul {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
