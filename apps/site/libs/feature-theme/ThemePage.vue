<script setup lang="ts">
import { useI18n } from "#imports";
import { usePageSeo, usePreferences } from "@docs/data-access";
import {
  ACCENTS,
  MODES,
  SKINS,
  themeMarkup,
  type Accent,
  type Mode,
  type Skin,
} from "@docs/model";
import { CodeBlock } from "@docs/ui-code";
import { SoneButton, SoneSegmented } from "@surface-one/vue";
import { computed } from "vue";

import tokenFiles from "../data-access/generated/tokens.json";

const { t } = useI18n();
const { theme, setTheme, resetTheme } = usePreferences();

const skins = computed(() =>
  SKINS.map((value) => ({ value, label: t(`theme.skins.${value}`) })),
);
const modes = computed(() =>
  MODES.map((value) => ({ value, label: t(`colorMode.${value}`) })),
);
const accents = computed(() =>
  ACCENTS.map((value) => ({
    value,
    label:
      value === "default"
        ? t("theme.accentDefault")
        : t(`theme.accents.${value}`),
  })),
);

const PALETTES = ["blue", "teal", "green", "orange", "pink"] as const;
const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
const SIZES = ["xs", "sm", "md", "base", "lg", "xl", "2xl", "3xl"];
const RADII = ["xs", "sm", "md", "lg", "xl", "pill"];
const SPACES = [1, 2, 3, 4, 5, 6, 7, 8];
const SHADOWS = ["sm", "md", "lg"];
const COLORS = [
  "--surface-base",
  "--surface-raised",
  "--surface-overlay",
  "--surface-hover",
  "--text-primary",
  "--text-secondary",
  "--accent",
  "--accent-text",
  "--accent-soft",
  "--border",
  "--border-strong",
  "--success-soft",
];
const CHART = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `--chart-${n}`);

usePageSeo({
  title: () => t("theme.title"),
  description: () => t("theme.description"),
});
</script>

<template>
  <main id="main" class="page" tabindex="-1">
    <header class="page-intro">
      <h1>{{ t("theme.title") }}</h1>
      <p>{{ t("theme.lead") }}</p>
    </header>

    <section class="controls" :aria-label="t('theme.controls')">
      <div>
        <span>{{ t("theme.skin") }}</span>
        <SoneSegmented
          :model-value="theme.skin"
          :options="skins"
          :aria-label="t('theme.skin')"
          @update:model-value="setTheme({ skin: $event as Skin })"
        />
      </div>
      <div>
        <span>{{ t("theme.mode") }}</span>
        <SoneSegmented
          :model-value="theme.mode"
          :options="modes"
          :aria-label="t('theme.mode')"
          @update:model-value="setTheme({ mode: $event as Mode })"
        />
      </div>
      <div>
        <span>{{ t("theme.accent") }}</span>
        <SoneSegmented
          :model-value="theme.accent"
          :options="accents"
          :aria-label="t('theme.accent')"
          @update:model-value="setTheme({ accent: $event as Accent })"
        />
      </div>
      <CodeBlock :code="themeMarkup(theme)" lang="html" />
      <SoneButton type="button" variant="ghost" size="sm" @click="resetTheme">{{
        t("theme.reset")
      }}</SoneButton>
    </section>

    <section
      v-for="group in [
        { id: 'colors', lead: 'colorsLead', names: COLORS },
        { id: 'chart', lead: 'chartLead', names: CHART },
      ]"
      :key="group.id"
      :aria-labelledby="group.id"
    >
      <h2 :id="group.id">{{ t(`theme.sections.${group.id}`) }}</h2>
      <p>{{ t(`theme.sections.${group.lead}`) }}</p>
      <ul class="swatches">
        <li v-for="name in group.names" :key="name">
          <span :style="{ background: `var(${name})` }" /><code>{{
            name
          }}</code>
        </li>
      </ul>
    </section>

    <section aria-labelledby="palette">
      <h2 id="palette">{{ t("theme.sections.palette") }}</h2>
      <div v-for="palette in PALETTES" :key="palette" class="palette">
        <h3>{{ t(`theme.accents.${palette}`) }}</h3>
        <span
          v-for="step in STEPS"
          :key="step"
          :title="`--${palette}-${step}`"
          :style="{ background: `var(--${palette}-${step})` }"
        />
      </div>
    </section>

    <section aria-labelledby="typography">
      <h2 id="typography">{{ t("theme.sections.typography") }}</h2>
      <p>{{ t("theme.sections.typographyLead") }}</p>
      <div v-for="size in SIZES" :key="size" class="type">
        <code>--font-size-{{ size }}</code>
        <span :style="{ fontSize: `var(--font-size-${size})` }">{{
          t("theme.sample")
        }}</span>
      </div>
    </section>

    <div class="shapes">
      <section aria-labelledby="radius">
        <h2 id="radius">{{ t("theme.sections.radius") }}</h2>
        <p v-for="name in RADII" :key="name">
          <span
            class="shape"
            :style="{ borderRadius: `var(--radius-${name})` }"
          /><code>--radius-{{ name }}</code>
        </p>
      </section>
      <section aria-labelledby="spacing">
        <h2 id="spacing">{{ t("theme.sections.spacing") }}</h2>
        <p v-for="name in SPACES" :key="name">
          <span class="bar" :style="{ width: `var(--space-${name})` }" /><code
            >--space-{{ name }}</code
          >
        </p>
      </section>
      <section aria-labelledby="shadows">
        <h2 id="shadows">{{ t("theme.sections.shadows") }}</h2>
        <p v-for="name in SHADOWS" :key="name">
          <span
            class="shape"
            :style="{ boxShadow: `var(--shadow-${name})` }"
          /><code>--shadow-{{ name }}</code>
        </p>
      </section>
    </div>

    <section aria-labelledby="tokens">
      <h2 id="tokens">{{ t("theme.sections.tokens") }}</h2>
      <p>{{ t("theme.sections.tokensLead") }}</p>
      <details v-for="file in tokenFiles" :key="file.file">
        <summary>
          <code>{{ file.file }}</code> <small>{{ file.names.length }}</small>
        </summary>
        <p class="names">
          <code v-for="name in file.names" :key="name">{{ name }}</code>
        </p>
      </details>
    </section>
  </main>
</template>

<style scoped lang="scss">
section {
  margin-top: var(--space-7);
}

h2 {
  margin: 0;
  font-size: var(--font-size-2xl);
}

section > p {
  margin: var(--space-2) 0 var(--space-4);
  color: var(--text-secondary);
}

.controls {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);
  padding: var(--space-5);
  border: var(--border-width-thin) solid var(--border);
  border-radius: var(--radius-xl);
}

.controls > div:not(.code) {
  display: grid;
  grid-template-columns: 7rem minmax(0, 1fr);
  align-items: center;
  overflow-x: auto;
}

.controls > .btn {
  justify-self: start;
}

.swatches {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr));
  gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}

.swatches span {
  display: block;
  height: var(--space-8);
  margin-bottom: var(--space-2);
  border: var(--border-width-thin) solid var(--border-strong);
  border-radius: var(--radius-md);
}

code {
  font-size: var(--font-size-sm);
}

.palette {
  display: grid;
  grid-template-columns: 5rem repeat(10, minmax(0, 1fr));
  align-items: center;
  margin-top: var(--space-3);
}

.palette h3 {
  margin: 0;
  font-size: var(--font-size-sm);
}

.palette span {
  height: var(--space-7);
}

.type {
  display: grid;
  grid-template-columns: 10rem minmax(0, 1fr);
  gap: var(--space-4);
  align-items: baseline;
  padding-block: var(--space-3);
  border-top: var(--border-width-thin) solid var(--border);
}

.shapes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr));
  gap: var(--space-6);
}

.shapes p {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.shape {
  width: var(--space-7);
  height: var(--space-7);
  border: var(--border-width-thin) solid var(--border-strong);
  background: var(--surface-raised);
}

.bar {
  height: var(--space-3);
  background: var(--accent);
}

details {
  border-top: var(--border-width-thin) solid var(--border);
}

summary {
  padding-block: var(--space-3);
  cursor: pointer;
}

.names {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

@media (width < 760px) {
  .controls > div:not(.code),
  .type {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-2);
  }
}
</style>
