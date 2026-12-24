<script setup lang="ts">
import { ComponentPlayground } from "@docs/feature-components";

defineProps<{ name: string }>();
</script>

<template><ComponentPlayground :slug="name" /></template>
