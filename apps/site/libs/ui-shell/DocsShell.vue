<script setup lang="ts">
import { useRoute } from "#imports";
import { SoneIcon } from "@surface-one/vue";
import { ref, watch } from "vue";

defineProps<{ label: string }>();

const route = useRoute();
const open = ref(false);

watch(
  () => route.path,
  () => {
    open.value = false;
  },
);
</script>

<template>
  <div class="shell">
    <button
      type="button"
      class="shell-toggle"
      :aria-expanded="open"
      @click="open = !open"
    >
      {{ label }}
      <SoneIcon :icon="open ? 'chevron-up' : 'chevron-down'" size="sm" />
    </button>
    <aside
      class="shell-rail"
      :data-open="open || undefined"
      :aria-label="label"
    >
      <slot name="rail" />
    </aside>
    <main id="main" class="shell-main" tabindex="-1"><slot /></main>
  </div>
</template>

<style scoped lang="scss">
.shell {
  display: grid;
  grid-template-columns: var(--shell-sidebar-w) minmax(0, 1fr);
  max-width: 90rem;
  margin-inline: auto;
}

.shell-toggle {
  display: none;
}

.shell-rail {
  position: sticky;
  top: calc(var(--page-site-header-h) + var(--border-width-thin));
  align-self: start;
  height: calc(100dvh - var(--page-site-header-h) - var(--border-width-thin));
  overflow: auto;
  padding: var(--space-6) var(--space-4);
  border-inline-end: var(--border-width-thin) solid var(--border);
  scrollbar-width: thin;
}

.shell-main {
  width: min(60rem, 100% - var(--space-8) * 2);
  min-width: 0;
  margin-inline: auto;
  padding-top: var(--space-10);
}

@media (width < 1200px) {
  .shell-main {
    width: calc(100% - var(--space-5) * 2);
  }
}

@media (width < 1000px) {
  .shell {
    display: block;
  }

  .shell-toggle {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    min-height: var(--space-7);
    padding-inline: var(--space-5);
    border: 0;
    border-bottom: var(--border-width-thin) solid var(--border);
    background: var(--surface-base);
    color: var(--text-primary);
    font: inherit;
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    cursor: pointer;
  }

  .shell-rail {
    display: none;
    position: static;
    height: auto;
    border: 0;
    border-bottom: var(--border-width-thin) solid var(--border);
  }

  .shell-rail[data-open] {
    display: block;
  }

  .shell-main {
    padding-top: var(--space-5);
  }
}

@media (width < 740px) {
  .shell-toggle {
    padding-inline: var(--space-4);
  }

  .shell-main {
    width: calc(100% - var(--space-4) * 2);
  }
}
</style>
