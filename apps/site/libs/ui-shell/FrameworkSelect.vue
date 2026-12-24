<script setup lang="ts">
import { useI18n } from "#imports";
import { usePreferences } from "@docs/data-access";
import { FRAMEWORKS } from "@docs/model";
import {
  SoneIcon,
  SoneMenu,
  SoneMenuRadioItem,
  SoneMenuTrigger,
} from "@surface-one/vue";

const { t } = useI18n();
const { framework, current, setFramework } = usePreferences();
</script>

<template>
  <SoneMenuTrigger
    class="tool"
    align="end"
    :aria-label="`${t('ui.framework')}: ${current.label}`"
  >
    <SoneIcon icon="code" size="sm" />
    <span class="tool-label">{{ current.label }}</span>
    <SoneIcon icon="chevron-down" size="xs" />
    <template #menu>
      <SoneMenu :aria-label="t('ui.framework')">
        <SoneMenuRadioItem
          v-for="item in FRAMEWORKS"
          :key="item.id"
          type="button"
          :checked="item.id === framework"
          @click="setFramework(item.id)"
          >{{ item.label }}</SoneMenuRadioItem
        >
      </SoneMenu>
    </template>
  </SoneMenuTrigger>
</template>
