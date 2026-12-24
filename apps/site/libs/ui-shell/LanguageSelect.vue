<script setup lang="ts">
import { navigateTo, useI18n, useSwitchLocalePath } from "#imports";
import { LANGUAGES, type LanguageCode } from "@docs/model";
import {
  SoneIcon,
  SoneMenu,
  SoneMenuRadioItem,
  SoneMenuTrigger,
} from "@surface-one/vue";

const { t, locale } = useI18n();
const switchLocalePath = useSwitchLocalePath();

const choose = (code: LanguageCode) => navigateTo(switchLocalePath(code));
</script>

<template>
  <SoneMenuTrigger class="tool" align="end" :aria-label="t('a11y.language')">
    <SoneIcon icon="globe" size="sm" />
    <template #menu>
      <SoneMenu :aria-label="t('a11y.language')">
        <SoneMenuRadioItem
          v-for="item in LANGUAGES"
          :key="item.code"
          type="button"
          :lang="item.tag"
          :checked="item.code === locale"
          @click="choose(item.code)"
          >{{ item.name }}</SoneMenuRadioItem
        >
      </SoneMenu>
    </template>
  </SoneMenuTrigger>
</template>
