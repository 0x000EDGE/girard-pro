<script setup lang="ts">
import type { ListProjectsCollectionItem } from "@nuxt/content";

const props = withDefaults(defineProps<{
    project: ListProjectsCollectionItem
    index: number
    vertical?: boolean
}>(), {
    vertical: false,
});
</script>

<template>
    <Motion
        :initial="{ opacity: 0, transform: 'translateY(10px)' }"
        :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
        :transition="{ delay: 0.2 * index }"
        :in-view-options="{ once: true }"
        >

        <UBlogPost
            v-bind="project"
            :orientation="vertical ? 'vertical' : 'horizontal'"
            target="_blank"
            :ui="{
                title: vertical ? 'line-clamp-1' : '',
                description: vertical ? 'line-clamp-2' : '',
                image: 'object-cover object-center',
            }"
        >
            <template #badge>
                <div class="flex gap-2">
                    <UBadge
                        v-for="(badge, badgeIndex) in project.badges"
                        :key="badgeIndex"
                        :label="badge"
                        variant="outline"
                        color="neutral"
                    />
                </div>
            </template>
        </UBlogPost>
    </Motion>
</template>
