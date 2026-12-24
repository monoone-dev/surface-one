<script setup lang="ts">
import { useSitePath } from "@docs/data-access";
import { NuxtLink } from "#components";
import { SITE } from "@docs/model";
import { computed } from "vue";

const { href = "" } = defineProps<{ href?: string }>();

const sitePath = useSitePath();
const storybook = computed(() => href.startsWith("/storybook"));
const internal = computed(() => href.startsWith("/") && !storybook.value);
</script>

<template>
  <NuxtLink v-if="internal" :to="sitePath(href)"><slot /></NuxtLink>
  <a v-else :href="storybook ? SITE.storybook : href"><slot /></a>
</template>
