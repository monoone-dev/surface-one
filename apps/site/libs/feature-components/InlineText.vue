<script setup lang="ts">
import { computed } from "vue";

const { text } = defineProps<{ text: string }>();

const pieces = computed(() =>
  text
    .split(/`([^`]+)`/)
    .map((value, index) => ({ value, code: index % 2 === 1 })),
);
</script>

<template>
  <p class="inline-text">
    <template v-for="(piece, index) in pieces" :key="index"
      ><code v-if="piece.code">{{ piece.value }}</code
      ><template v-else>{{ piece.value }}</template></template
    >
  </p>
</template>

<style scoped lang="scss">
.inline-text {
  margin: var(--space-1) 0 0;
  line-height: var(--leading-relaxed);
}
</style>
