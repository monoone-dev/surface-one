<script setup lang="ts">
import { CodeBlock } from "@docs/ui-code";

const { code = "", language = "" } = defineProps<{
  code?: string;
  language?: string | null;
}>();
</script>

<template><CodeBlock :code="code" :lang="language ?? ''" /></template>
