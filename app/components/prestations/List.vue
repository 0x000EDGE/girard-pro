<script setup lang="ts">
import type { PrestationsCollectionItem } from "@nuxt/content";

const props = defineProps<{
    page: PrestationsCollectionItem;
}>();

// On garantit à TypeScript que prestations est un tableau d'objets
const prestationsList = computed(() => {
    return (props.page.prestations as Record<string, any>[]) ?? [];
});
</script>

<template>
    <UPageSection
        :ui="{
            container: 'pt-0!',
        }"
    >
        <UPageGrid v-if="prestationsList.length">
            <UPageCard
            v-for="(prestation, index) in prestationsList"
            :key="index"
            variant="soft"
            >
                <UPageFeature
                    v-bind="prestation"
                />
            </UPageCard>
        </UPageGrid>
    </UPageSection>
</template>
