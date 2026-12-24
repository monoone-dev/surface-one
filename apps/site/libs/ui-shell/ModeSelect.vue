<script setup lang="ts">
import { useI18n } from "#imports";
import { usePreferences } from "@docs/data-access";
import { MODES } from "@docs/model";
import {
  SoneIcon,
  SoneMenu,
  SoneMenuRadioItem,
  SoneMenuTrigger,
} from "@surface-one/vue";

const { t } = useI18n();
const { theme, setTheme } = usePreferences();

const ICONS = { system: "display", light: "sun", dark: "moon" } as const;
</script>

<template>
  <SoneMenuTrigger class="tool" align="end" :aria-label="t('a11y.colorMode')">
    <SoneIcon :icon="ICONS[theme.mode]" size="sm" />
    <template #menu>
      <SoneMenu :aria-label="t('a11y.colorMode')">
        <SoneMenuRadioItem
          v-for="mode in MODES"
          :key="mode"
          type="button"
          :checked="mode === theme.mode"
          @click="setTheme({ mode })"
          >{{ t(`colorMode.${mode}`) }}</SoneMenuRadioItem
        >
      </SoneMenu>
    </template>
  </SoneMenuTrigger>
</template>
