<script setup lang="ts">
import { useRoute } from "#imports";
import { GuidePage } from "@docs/feature-guide";

const slug = String(useRoute().params.slug);
</script>

<template><GuidePage :slug="slug" /></template>
