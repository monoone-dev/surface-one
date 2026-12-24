<script setup lang="ts">
import { useI18n } from "#imports";
import { useIntersectionObserver } from "@vueuse/core";
import { onMounted, ref } from "vue";

const { items } = defineProps<{ items: { id: string; text: string }[] }>();

const { t } = useI18n();
const current = ref(items[0]?.id);
const targets = ref<HTMLElement[]>([]);

onMounted(() => {
  targets.value = items.flatMap(({ id }) => document.getElementById(id) ?? []);
});

useIntersectionObserver(
  targets,
  (entries) => {
    const visible = entries.find((entry) => entry.isIntersecting);

    if (visible) current.value = visible.target.id;
  },
  { rootMargin: "-20% 0px -65% 0px" },
);
</script>

<template>
  <nav class="outline" :aria-label="t('a11y.onThisPage')">
    <a
      v-for="item in items"
      :key="item.id"
      :href="`#${item.id}`"
      :aria-current="item.id === current ? 'location' : undefined"
      >{{ item.text }}</a
    >
  </nav>
</template>

<style scoped lang="scss">
.outline {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--space-5);
  margin-block: var(--space-5);
  border-bottom: var(--border-width-thin) solid var(--border);
}

.outline a {
  display: flex;
  align-items: center;
  min-height: var(--space-10);
  border-bottom: var(--border-width-thick) solid transparent;
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}

.outline a:hover {
  color: var(--accent-text);
}

.outline a[aria-current] {
  border-bottom-color: var(--accent);
  color: var(--accent-text);
}
</style>
