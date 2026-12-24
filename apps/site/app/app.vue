<script setup lang="ts">
import { NuxtLayout, NuxtPage } from "#components";
import { useHead, useLocaleHead } from "#imports";
import { SITE } from "@docs/model";
import { computed } from "vue";

const locale = useLocaleHead({ seo: true });

const absolute = (url?: string) => (url === SITE.url ? `${SITE.url}/` : url);

useHead({
  htmlAttrs: { lang: computed(() => locale.value.htmlAttrs?.lang) },
  link: computed(() =>
    (locale.value.link ?? []).map((link) => ({
      ...link,
      href: absolute(link.href),
    })),
  ),
  meta: computed(() =>
    (locale.value.meta ?? []).map((meta) => ({
      ...meta,
      content: absolute(meta.content),
    })),
  ),
  titleTemplate: (title) =>
    title?.includes("SurfaceOne") ? title : `${title} · SurfaceOne`,
});
</script>

<template>
  <NuxtLayout><NuxtPage /></NuxtLayout>
</template>
