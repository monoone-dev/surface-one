<script setup lang="ts">
import { useRoute } from "#imports";
import { TemplatePage } from "@docs/feature-templates";

const slug = String(useRoute().params.slug);
</script>

<template><TemplatePage :slug="slug" /></template>
