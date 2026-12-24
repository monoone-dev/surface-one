<script setup lang="ts">
import { useSitePath } from "@docs/data-access";
import { NuxtLink } from "#components";
import { useI18n } from "#imports";

interface PagerLink {
  to: string;
  title: string;
}

defineProps<{ previous?: PagerLink; next?: PagerLink }>();

const { t } = useI18n();
const sitePath = useSitePath();
</script>

<template>
  <nav
    class="pager"
    :aria-label="`${t('components.page.previous')} / ${t('components.page.next')}`"
  >
    <NuxtLink v-if="previous" :to="sitePath(previous.to)" rel="prev">
      <small>{{ t("components.page.previous") }}</small
      >{{ previous.title }}
    </NuxtLink>
    <NuxtLink v-if="next" class="pager-next" :to="sitePath(next.to)" rel="next">
      <small>{{ t("components.page.next") }}</small
      >{{ next.title }}
    </NuxtLink>
  </nav>
</template>

<style scoped lang="scss">
.pager {
  display: flex;
  justify-content: space-between;
  gap: var(--space-5);
  margin-top: var(--space-8);
  font-weight: var(--font-weight-medium);
}

.pager a:hover {
  text-decoration: underline;
  text-underline-offset: var(--link-underline-offset);
}

.pager-next {
  margin-inline-start: auto;
  text-align: end;
}

small {
  display: block;
  color: var(--text-secondary);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-normal);
}
</style>
