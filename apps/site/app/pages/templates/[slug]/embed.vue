<script setup lang="ts">
import { definePageMeta, useRoute } from "#imports";
import { TemplateEmbed } from "@docs/feature-templates";

definePageMeta({ layout: "bare" });

const slug = String(useRoute().params.slug);
</script>

<template><TemplateEmbed :slug="slug" /></template>
