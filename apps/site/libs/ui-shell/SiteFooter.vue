<script setup lang="ts">
import { useSitePath } from "@docs/data-access";
import { NuxtLink } from "#components";
import { useI18n } from "#imports";
import { SITE } from "@docs/model";

const { t } = useI18n();
const sitePath = useSitePath();
</script>

<template>
  <footer class="foot">
    <p>{{ t("footer.license") }}</p>
    <nav :aria-label="t('footer.project')">
      <NuxtLink :to="sitePath('/changelog')">{{ t("nav.changelog") }}</NuxtLink>
      <a :href="SITE.storybook">{{ t("nav.storybook") }}</a>
      <a :href="SITE.repository">{{ t("nav.github") }}</a>
    </nav>
  </footer>
</template>

<style scoped lang="scss">
.foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-3) var(--space-5);
  max-width: 90rem;
  margin: var(--space-8) auto 0;
  padding: var(--space-5);
  border-top: var(--border-width-thin) solid var(--border);
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
}

.foot p {
  margin: 0;
}

.foot nav {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
}

.foot a {
  color: inherit;
}

.foot a:hover {
  color: var(--accent-text);
}
</style>
