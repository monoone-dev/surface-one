<script setup lang="ts">
import { useI18n } from "#imports";
import { usePageSeo } from "@docs/data-access";
import { SITE } from "@docs/model";

import releases from "../data-access/generated/changelog.json";

const { t, locale } = useI18n();
const format = (date: string) =>
  new Intl.DateTimeFormat(locale.value, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date));

usePageSeo({
  title: () => t("changelog.title"),
  description: () => t("changelog.description"),
});
</script>

<template>
  <main id="main" class="page" tabindex="-1">
    <header class="page-intro">
      <h1>{{ t("changelog.heading") }}</h1>
      <p>{{ t("changelog.lead") }}</p>
      <p v-if="locale !== 'en'">{{ t("changelog.englishNote") }}</p>
      <p>
        <a :href="`${SITE.repository}/releases`">{{ t("changelog.github") }}</a>
      </p>
    </header>
    <article
      v-for="release in releases"
      :id="`v${release.version}`"
      :key="release.version"
    >
      <header>
        <h2>
          <a :href="`#v${release.version}`">{{ release.version }}</a>
        </h2>
        <time :datetime="release.date">{{ format(release.date) }}</time>
      </header>
      <div lang="en">
        <section v-for="section in release.sections" :key="section.title">
          <h3 v-if="section.title">{{ section.title }}</h3>
          <div class="notes" v-html="section.html" />
        </section>
      </div>
    </article>
  </main>
</template>

<style scoped lang="scss">
article {
  display: grid;
  grid-template-columns: 10rem minmax(0, 1fr);
  gap: var(--space-5);
  margin-top: var(--space-6);
  padding-top: var(--space-6);
  border-top: var(--border-width-thin) solid var(--border);
}

h2 {
  margin: 0;
  font-size: var(--font-size-xl);
}

h2 a {
  color: var(--text-primary);
}

time {
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
}

h3 {
  margin: 0 0 var(--space-2);
  font-size: var(--font-size-base);
}

section + section {
  margin-top: var(--space-5);
}

.notes {
  max-width: 72ch;
  line-height: var(--leading-relaxed);
}

.notes :deep(ul) {
  margin: 0;
  padding-inline-start: var(--space-5);
}

.notes :deep(a) {
  text-decoration: underline;
}

@media (width < 740px) {
  article {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-3);
  }
}
</style>
