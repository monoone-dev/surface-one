<script setup lang="ts">
import { usePreferences } from "@docs/data-access";

const { framework } = usePreferences();
</script>

<template><slot :name="framework" /></template>
