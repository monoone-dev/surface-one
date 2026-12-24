<script setup lang="ts">
import { createError, useI18n } from "#imports";
import { loadTemplateScreen, usePageSeo } from "@docs/data-access";
import { markRaw } from "vue";

const { slug } = defineProps<{ slug: string }>();

const { t } = useI18n();
const screen = await loadTemplateScreen(slug);

if (!screen)
  throw createError({
    statusCode: 404,
    statusMessage: "Not Found",
    fatal: true,
  });

const Screen = markRaw(screen);

usePageSeo({
  title: () => t(`templates.items.${slug}.title`),
  description: () => t(`templates.items.${slug}.description`),
  index: false,
});
</script>

<template>
  <main :aria-label="t(`templates.items.${slug}.title`)">
    <h1 class="visually-hidden">{{ t(`templates.items.${slug}.title`) }}</h1>
    <component :is="Screen" />
  </main>
</template>
