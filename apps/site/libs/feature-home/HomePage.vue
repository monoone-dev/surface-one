<script setup lang="ts">
import { NuxtLink } from "#components";
import { useI18n } from "#imports";
import {
  useCatalog,
  usePageSeo,
  usePreferences,
  useSitePath,
} from "@docs/data-access";
import {
  FRAMEWORKS,
  SKINS,
  installCommand,
  type FrameworkId,
  type Skin,
} from "@docs/model";
import { CodeBlock } from "@docs/ui-code";
import { SoneSegmented } from "@surface-one/vue";
import { computed } from "vue";

import HomeShowcase from "./HomeShowcase.vue";
import HomeStack from "./HomeStack.vue";

const { t } = useI18n();
const sitePath = useSitePath();
const { entries } = useCatalog();
const { framework, theme, setFramework, setTheme } = usePreferences();

const skins = computed(() =>
  SKINS.map((value) => ({ value, label: t(`theme.skins.${value}`) })),
);
const frameworks = FRAMEWORKS.map(({ id, label }) => ({ value: id, label }));

const SETUP: Record<FrameworkId, { lang: string; code: string }> = {
  angular: {
    lang: "json",
    code: `"styles": [\n  "@surface-one/tokens",\n  "@surface-one/angular/styles.css"\n]`,
  },
  vue: {
    lang: "ts",
    code: `export default defineNuxtConfig({\n  modules: ["@surface-one/vue/nuxt"],\n});`,
  },
  react: {
    lang: "ts",
    code: `import "@surface-one/tokens";\nimport "@surface-one/react/styles.css";`,
  },
  "react-native": {
    lang: "tsx",
    code: `import { SurfaceOneProvider } from "@surface-one/react-native";\nimport { surface } from "@surface-one/react-native/skins";\n\n<SurfaceOneProvider skin={surface}>{children}</SurfaceOneProvider>;`,
  },
};

usePageSeo({
  title: () => t("home.title"),
  description: () => t("meta.description"),
});
</script>

<template>
  <main id="main" class="home" tabindex="-1">
    <div class="hero">
      <div>
        <h1>
          {{ t("ui.heroOne") }}<br /><span>{{ t("ui.heroTwo") }}</span>
        </h1>
        <p class="lead">{{ t("ui.heroLead", { count: entries.length }) }}</p>
        <div class="actions">
          <NuxtLink
            class="btn"
            data-variant="accent"
            data-size="lg"
            :to="sitePath('/guide/introduction')"
            >{{ t("home.getStarted") }}</NuxtLink
          >
          <NuxtLink
            class="btn"
            data-variant="outline"
            data-size="lg"
            :to="sitePath('/components')"
            >{{ t("home.browseComponents") }}</NuxtLink
          >
        </div>
        <CodeBlock
          class="hero-install"
          :code="installCommand(framework)"
          lang="bash"
        />
      </div>
      <HomeStack class="hero-art" />
    </div>

    <section aria-labelledby="live">
      <div class="section-head">
        <div>
          <h2 id="live">{{ t("home.showcaseTitle") }}</h2>
          <p>{{ t("ui.liveLead") }}</p>
        </div>
        <SoneSegmented
          class="wrap"
          :model-value="theme.skin"
          :options="skins"
          :aria-label="t('theme.skin')"
          @update:model-value="setTheme({ skin: $event as Skin })"
        />
      </div>
      <HomeShowcase />
    </section>

    <section class="start" aria-labelledby="start">
      <div>
        <h2 id="start">{{ t("ui.startTitle") }}</h2>
        <p>{{ t("ui.startBody") }}</p>
      </div>
      <div class="start-steps">
        <SoneSegmented
          class="wrap"
          :model-value="framework"
          :options="frameworks"
          :aria-label="t('ui.framework')"
          @update:model-value="setFramework($event as FrameworkId)"
        />
        <CodeBlock :code="installCommand(framework)" lang="bash" />
        <CodeBlock
          :code="SETUP[framework].code"
          :lang="SETUP[framework].lang"
        />
      </div>
    </section>
  </main>
</template>

<style scoped lang="scss">
.home {
  width: min(75rem, 100% - var(--space-5) * 2);
  margin-inline: auto;
}

.hero {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-6);
  align-items: center;
  padding-block: var(--space-8);
}

h1 {
  margin: 0;
  font-size: clamp(var(--font-size-3xl), 5vw, var(--page-hero-title-size));
  font-weight: var(--font-weight-semibold);
}

h1 span {
  color: var(--accent-text);
}

.lead {
  max-width: 49ch;
  margin: var(--space-5) 0 var(--space-6);
  color: var(--text-secondary);
  font-size: var(--font-size-lg);
  line-height: var(--leading-relaxed);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.hero-install {
  margin-top: var(--space-5);
}

section {
  padding-top: var(--space-7);
  border-top: var(--border-width-thin) solid var(--border);
}

section + section {
  margin-top: var(--space-8);
}

h2 {
  margin: 0;
  font-size: var(--font-size-3xl);
}

section p {
  margin: var(--space-2) 0 0;
  color: var(--text-secondary);
}

.section-head {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: var(--space-4);
  margin-bottom: var(--space-5);
}

.wrap {
  max-width: 100%;
  overflow-x: auto;
}

.start {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: var(--space-6);
}

.start-steps {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);
}

@media (width < 760px) {
  .home {
    width: calc(100% - var(--space-4) * 2);
  }

  .hero,
  .start {
    grid-template-columns: minmax(0, 1fr);
  }

  .hero {
    padding-block: var(--space-10) var(--space-6);
  }

  h1 {
    font-size: clamp(var(--font-size-3xl), 10.6vw, var(--page-hero-title-size));
  }

  .hero-art {
    max-width: 28rem;
    justify-self: center;
  }
}
</style>
