<script setup lang="ts">
import type { AccueilCollectionItem } from "@nuxt/content";

defineProps<{
    page: AccueilCollectionItem;
}>();

const { data: latestProject } = await useAsyncData("latestProjects", () => {
    return queryCollection("listProjects").order("date", "DESC").limit(3).all();
});
</script>

<template>
    <UPageSection :title="page.projects.title" :links="page.projects.links" :ui="{container: 'pb-0!'}">
        <UBlogPosts>
            <ProjectsItem
                v-if="latestProject"
                v-for="(project, index) in latestProject"
                :key="project.title"
                :project
                :index
                vertical
            />
        </UBlogPosts>
    </UPageSection>
</template>
