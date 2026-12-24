<script setup lang="ts">
import { useGuideList, useSitePath } from "@docs/data-access";
import { NuxtLink } from "#components";
import { useI18n, useRoute } from "#imports";
import { SITE } from "@docs/model";
import {
  SoneIcon,
  SoneKbd,
  SoneLogo,
  SoneSheet,
  SoneSheetHeader,
  SoneSheetTitle,
} from "@surface-one/vue";
import { useEventListener } from "@vueuse/core";
import { computed, ref, watch } from "vue";

import FrameworkSelect from "./FrameworkSelect.vue";
import LanguageSelect from "./LanguageSelect.vue";
import { MAIN_LINKS } from "./links";
import ModeSelect from "./ModeSelect.vue";
import SearchPalette from "./SearchPalette.vue";

const { t } = useI18n();
const route = useRoute();
const sitePath = useSitePath();
const { data: guides } = useGuideList();
const menuOpen = ref(false);
const searchOpen = ref(false);

const section = computed(
  () =>
    MAIN_LINKS.find(({ key }) =>
      new RegExp(`^(/[a-z]{2})?/${key}(/|$)`).test(route.path),
    )?.key,
);

useEventListener("keydown", (event) => {
  if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey))
    return;
  event.preventDefault();
  searchOpen.value = true;
});

watch(
  () => route.path,
  () => {
    menuOpen.value = false;
  },
);
</script>

<template>
  <header class="mast">
    <div class="mast-row">
      <button
        type="button"
        class="tool mast-menu"
        :aria-label="t('a11y.openMenu')"
        @click="menuOpen = true"
      >
        <SoneIcon icon="menu" size="sm" />
      </button>
      <NuxtLink class="brand" :to="sitePath('/')">
        <SoneLogo kind="mark" size="sm" />SurfaceOne
      </NuxtLink>
      <nav class="mast-nav" :aria-label="t('a11y.mainNav')">
        <NuxtLink
          v-for="link in MAIN_LINKS"
          :key="link.key"
          :to="sitePath(link.to)"
          :aria-current="section === link.key ? 'true' : undefined"
          >{{ t(`nav.${link.key}`) }}</NuxtLink
        >
      </nav>
      <button
        type="button"
        class="find"
        aria-haspopup="dialog"
        @click="searchOpen = true"
      >
        <SoneIcon icon="search" size="sm" />
        <span>{{ t("ui.search") }}</span>
        <SoneKbd aria-hidden="true">⌘K</SoneKbd>
      </button>
      <FrameworkSelect />
      <LanguageSelect />
      <ModeSelect />
    </div>
  </header>

  <SearchPalette
    v-if="searchOpen"
    :guides="guides"
    @dismiss="searchOpen = false"
  />

  <SoneSheet v-if="menuOpen" side="left" @dismiss="menuOpen = false">
    <SoneSheetHeader as="header"
      ><SoneSheetTitle>SurfaceOne</SoneSheetTitle></SoneSheetHeader
    >
    <nav class="menu-links" :aria-label="t('a11y.mainNav')">
      <NuxtLink
        v-for="link in MAIN_LINKS"
        :key="link.key"
        :to="sitePath(link.to)"
        >{{ t(`nav.${link.key}`) }}</NuxtLink
      >
      <a :href="SITE.storybook">{{ t("nav.storybook") }}</a>
      <a :href="SITE.repository">{{ t("nav.github") }}</a>
    </nav>
  </SoneSheet>
</template>

<style scoped lang="scss">
.mast {
  position: sticky;
  top: 0;
  z-index: var(--z-dropdown);
  border-bottom: var(--border-width-thin) solid var(--border);
  background: var(--surface-base);
}

.mast-row {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  max-width: 90rem;
  min-height: var(--page-site-header-h);
  margin-inline: auto;
  padding-inline: var(--space-5);
  font-size: var(--font-size-sm);
}

.brand {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--text-primary);
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--display-tracking);
  white-space: nowrap;
}

.mast-nav {
  display: flex;
  gap: var(--space-5);
  margin-inline: var(--space-6) auto;
}

.mast-nav a {
  display: flex;
  align-items: center;
  min-height: var(--page-site-header-h);
  border-block: var(--border-width-thick) solid transparent;
  color: var(--text-secondary);
  font-weight: var(--font-weight-medium);
}

.mast-nav a:hover {
  color: var(--text-primary);
}

.mast-nav a[aria-current] {
  border-bottom-color: var(--accent);
  color: var(--text-primary);
}

.find {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  width: 13rem;
  min-height: var(--shell-footer-btn);
  padding-inline: var(--space-3) var(--space-2);
  border: var(--border-width-thin) solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface-hover);
  color: var(--text-secondary);
  font: inherit;
  cursor: pointer;
}

.find:hover {
  border-color: var(--border-strong);
  color: var(--text-primary);
}

.find span {
  margin-inline-end: auto;
}

.mast-menu {
  display: none;
}

.menu-links {
  display: grid;
  gap: var(--space-1);
  padding: var(--space-4);
}

.menu-links a {
  padding: var(--space-3);
  border-radius: var(--radius-md);
  color: var(--text-primary);
}

.menu-links a:hover {
  background: var(--surface-hover);
}

@media (width < 1100px) {
  .mast-nav {
    display: none;
  }

  .mast-menu {
    display: inline-flex;
  }

  .find {
    margin-inline-start: auto;
  }
}

@media (width < 680px) {
  .mast-row {
    gap: 0;
    padding-inline: var(--space-2);
  }

  .find {
    justify-content: center;
    width: var(--shell-footer-btn);
    padding: 0;
    border-color: transparent;
    background: none;
    color: var(--text-primary);
  }

  .find span,
  .find :deep(.kbd),
  .find :deep(sone-kbd) {
    position: absolute;
    overflow: hidden;
    clip-path: inset(50%);
  }
}
</style>
