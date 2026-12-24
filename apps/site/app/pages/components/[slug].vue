<script setup lang="ts">
import { useRoute } from "#imports";
import { ComponentPage } from "@docs/feature-components";

const slug = String(useRoute().params.slug);
</script>

<template><ComponentPage :slug="slug" /></template>
