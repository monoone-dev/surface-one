<script setup lang="ts">
import { NuxtLink } from "#components";
import { createError, useI18n } from "#imports";
import {
  loadTemplateSources,
  usePageSeo,
  usePreferences,
  useSitePath,
} from "@docs/data-access";
import { isTemplate } from "@docs/model";
import { CodeBlock } from "@docs/ui-code";
import { SoneSegmented } from "@surface-one/vue";
import { computed, ref } from "vue";

const { slug } = defineProps<{ slug: string }>();

const { t } = useI18n();
const sitePath = useSitePath();
const { framework, current } = usePreferences();
const device = ref("desktop");
const screen = `/surface-one/templates/${slug}/embed/`;

const fit = (event: Event) => {
  const frame = event.target as HTMLIFrameElement;
  const height = frame.contentDocument?.documentElement.scrollHeight;

  if (height) frame.style.height = `${height}px`;
};

const DEVICES = ["desktop", "tablet", "phone"] as const;
const devices = computed(() =>
  DEVICES.map((value) => ({ value, label: t(`templates.devices.${value}`) })),
);
const sources = isTemplate(slug) ? await loadTemplateSources(slug) : undefined;

if (!sources)
  throw createError({
    statusCode: 404,
    statusMessage: "Not Found",
    fatal: true,
  });

const title = computed(() => t(`templates.items.${slug}.title`));
const description = computed(() => t(`templates.items.${slug}.description`));
const source = computed(() => {
  if (framework.value === "react-native") return null;

  return framework.value === "angular"
    ? sources.source
    : sources[framework.value];
});

usePageSeo({
  title: () => `${title.value} — ${t("templates.title")}`,
  description: () => description.value,
});
</script>

<template>
  <main id="main" class="page" tabindex="-1">
    <p class="back">
      <NuxtLink :to="sitePath('/templates')"
        >← {{ t("templates.back") }}</NuxtLink
      >
    </p>
    <header class="page-intro">
      <h1>{{ title }}</h1>
      <p>{{ description }}</p>
    </header>
    <div class="bar">
      <SoneSegmented
        v-model="device"
        :options="devices"
        :aria-label="t('templates.viewport')"
      />
      <a :href="screen" target="_blank" rel="noopener">
        {{ t("templates.fullScreen") }}
        <span class="visually-hidden">{{ t("a11y.externalLink") }}</span>
      </a>
    </div>
    <div class="frame dots">
      <iframe
        :key="device"
        :data-device="device"
        :src="screen"
        :title="title"
        @load="fit"
      />
    </div>
    <h2>{{ t("components.page.code") }}</h2>
    <CodeBlock
      v-if="source"
      collapsible
      :code="source"
      :lang="current.lang"
      :title="`${slug}.${current.extension}`"
    />
    <p v-else>
      {{ t("ui.missing", { name: title, framework: current.label }) }}
    </p>
  </main>
</template>

<style scoped lang="scss">
.back {
  margin: 0 0 var(--space-4);
  font-size: var(--font-size-sm);
}

.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-block: var(--space-5) var(--space-4);
}

.frame {
  overflow: hidden;
  border: var(--border-width-thin) solid var(--border-strong);
  border-radius: var(--radius-xl);
}

iframe {
  display: block;
  width: 100%;
  height: 40rem;
  margin-inline: auto;
  border: 0;
  background: var(--surface-base);
}

iframe[data-device="tablet"] {
  max-width: 48rem;
}

iframe[data-device="phone"] {
  max-width: 24.375rem;
}

h2 {
  margin: var(--space-7) 0 var(--space-4);
  font-size: var(--font-size-2xl);
}
</style>
