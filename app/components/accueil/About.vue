<script setup lang="ts">
import type { AccueilCollectionItem } from "@nuxt/content";

defineProps<{
    page: AccueilCollectionItem;
}>();
</script>

<template>
    <UPageSection
        :title="page.about.title"
        :description="page.about.description"
        :ui="{
            container: 'p-0! ',
            title: 'text-left text-lg sm:text-lg lg:text-xl font-medium',
            description:
                'text-left mt-3 text-sm sm:text-base lg:text-sm text-muted',
        }"
    />
</template>

<style scoped></style>
