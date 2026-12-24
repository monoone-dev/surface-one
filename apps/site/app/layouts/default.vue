<script setup lang="ts">
import { SiteFooter, SiteHeader } from "@docs/ui-shell";
import { useI18n } from "#imports";

const { t } = useI18n();
</script>

<template>
  <a class="skip-link" href="#main">{{ t("a11y.skipToContent") }}</a>
  <SiteHeader />
  <slot />
  <SiteFooter />
</template>
