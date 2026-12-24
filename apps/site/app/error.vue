<script setup lang="ts">
import { useSitePath } from "@docs/data-access";
import { NuxtLayout, NuxtLink } from "#components";
import { useHead, useI18n } from "#imports";

const { t } = useI18n();
const sitePath = useSitePath();

useHead({
  title: t("notFound.title"),
  meta: [{ name: "robots", content: "noindex" }],
});
</script>

<template>
  <NuxtLayout name="default">
    <main id="main" class="page lost" tabindex="-1">
      <h1>{{ t("notFound.title") }}</h1>
      <p>{{ t("notFound.description") }}</p>
      <NuxtLink class="btn" data-variant="accent" :to="sitePath('/')">{{
        t("notFound.back")
      }}</NuxtLink>
    </main>
  </NuxtLayout>
</template>

<style scoped lang="scss">
.lost {
  display: grid;
  justify-items: start;
  gap: var(--space-4);
  padding-block: var(--space-8);
}
</style>
