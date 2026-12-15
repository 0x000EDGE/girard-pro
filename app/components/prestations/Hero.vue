<script setup lang="ts">
import type { PrestationsCollectionItem } from "@nuxt/content";

defineProps<{
    page: PrestationsCollectionItem;
}>();
</script>

<template>
    <UPageHero
        :title="page.title"
        :description="page.description"
        :ui="{
            title: 'mx-0! text-left',
            description: 'mx-0! text-left',
            links: 'justify-start',
        }"
        :links="page.links"
    >
    </UPageHero>
</template>
