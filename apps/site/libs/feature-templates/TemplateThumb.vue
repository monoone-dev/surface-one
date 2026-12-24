<script setup lang="ts">
import { useIntersectionObserver } from "@vueuse/core";
import { ref, useTemplateRef } from "vue";

const { slug } = defineProps<{ slug: string }>();

const root = useTemplateRef<HTMLElement>("root");
const seen = ref(false);

const { stop } = useIntersectionObserver(root, ([entry]) => {
  if (!entry?.isIntersecting) return;
  seen.value = true;
  stop();
});
</script>

<template>
  <div ref="root" class="thumb dots" aria-hidden="true" inert>
    <iframe
      v-if="seen"
      :src="`/surface-one/templates/${slug}/embed/`"
      tabindex="-1"
      title=""
    />
  </div>
</template>

<style scoped lang="scss">
.thumb {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: var(--border-width-thin) solid var(--border-strong);
  border-radius: var(--radius-xl);
  container-type: inline-size;
}

.thumb iframe {
  width: 200%;
  height: 200%;
  border: 0;
  transform: scale(0.5);
  transform-origin: 0 0;
}
</style>
