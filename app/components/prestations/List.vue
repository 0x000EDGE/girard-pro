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
            <Motion
                v-for="(prestation, index) in prestationsList"
                :initial="{ opacity: 0, transform: 'translateY(10px)' }"
                :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
                :transition="{ delay: 0.2 * index }"
                :in-view-options="{ once: true }"
            >
                <UPageCard :key="index" variant="soft">
                    <UPageFeature v-bind="prestation" />
                </UPageCard>
            </Motion>
        </UPageGrid>
    </UPageSection>
</template>
