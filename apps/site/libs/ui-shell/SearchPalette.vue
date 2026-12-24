<script setup lang="ts">
import { navigateTo, useI18n } from "#imports";
import { useCatalog, useSitePath } from "@docs/data-access";
import {
  SoneCommand,
  SoneCommandDialog,
  SoneCommandEmpty,
  SoneCommandGroup,
  SoneCommandInput,
  SoneCommandItem,
  SoneCommandList,
} from "@surface-one/vue";

import { MAIN_LINKS } from "./links";

const { guides } = defineProps<{ guides: { path: string; title: string }[] }>();

const emit = defineEmits<{ dismiss: [] }>();

const { t } = useI18n();
const sitePath = useSitePath();
const { groups } = useCatalog();

const go = async (path: string) => {
  emit("dismiss");
  await navigateTo(sitePath(path));
};
</script>

<template>
  <SoneCommandDialog :label="t('ui.search')" @dismiss="emit('dismiss')">
    <SoneCommand>
      <SoneCommandInput
        data-autofocus
        :placeholder="t('ui.searchPlaceholder')"
        :aria-label="t('ui.search')"
      />
      <SoneCommandList :aria-label="t('ui.search')">
        <SoneCommandEmpty>{{ t("ui.noMatches") }}</SoneCommandEmpty>
        <SoneCommandGroup :heading="t('a11y.mainNav')">
          <SoneCommandItem
            v-for="link in MAIN_LINKS"
            :key="link.key"
            @select="go(link.to)"
            >{{ t(`nav.${link.key}`) }}</SoneCommandItem
          >
        </SoneCommandGroup>
        <SoneCommandGroup :heading="t('nav.guide')">
          <SoneCommandItem
            v-for="guide in guides"
            :key="guide.path"
            @select="go(guide.path)"
            >{{ guide.title }}</SoneCommandItem
          >
        </SoneCommandGroup>
        <SoneCommandGroup
          v-for="group in groups"
          :key="group.id"
          :heading="t(`components.categories.${group.id}.name`)"
        >
          <SoneCommandItem
            v-for="entry in group.entries"
            :key="entry.slug"
            :keywords="[entry.slug]"
            @select="go(`/components/${entry.slug}`)"
            >{{ entry.name }}</SoneCommandItem
          >
        </SoneCommandGroup>
      </SoneCommandList>
    </SoneCommand>
  </SoneCommandDialog>
</template>
