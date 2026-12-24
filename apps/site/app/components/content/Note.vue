<script setup lang="ts">
import { SoneIcon } from "@surface-one/vue";
</script>

<template>
  <div class="note" role="note">
    <SoneIcon icon="lightbulb" size="base" />
    <div><slot /></div>
  </div>
</template>

<style scoped lang="scss">
.note {
  display: flex;
  gap: var(--space-3);
  margin-block: var(--space-5);
  padding: var(--space-4);
  border-inline-start: var(--border-width-thick) solid var(--accent);
  background: var(--accent-soft);
}

.note :deep(p) {
  margin: 0;
}
</style>
