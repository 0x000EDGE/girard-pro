<script setup lang="ts">
import type { BlogCollectionItem } from "@nuxt/content";

defineProps<{
    page: BlogCollectionItem;
}>();
</script>

<template>
    <UPageHero
        :title="page.title"
        :description="page.description"
        :links="page.links"
        :ui="{
            title: 'mx-0! text-left',
            description: 'mx-0! text-left',
            links: 'justify-start',
        }"
    />
</template>
