<script setup lang="ts">
import type { ProjectsCollectionItem } from "@nuxt/content";

defineProps<{
    page: ProjectsCollectionItem;
}>();

const { data: projects } = await useAsyncData("listProjects", () => {
    return queryCollection("listProjects").all();
});

const allCategories = computed(() => [
    "Toutes",
    ...new Set(projects.value?.flatMap((project) => project.badges ?? [])),
]);
const selectedCategorie = ref("Toutes");
const searchQuery = ref("");

const resetSearch = () => {
    selectedCategorie.value = "Toutes"
    searchQuery.value = ""
}

const sortedProjects = computed(() => {
    if (!projects.value) return [];

    const query = searchQuery.value.trim().toLowerCase();

    return projects.value.filter((project) => {
        // 1. Le <select> filtre uniquement par catégorie (badges)
        const matchesCategory =
            selectedCategorie.value === "Toutes" ||
            project.badges?.includes(selectedCategorie.value);

        // 2. L'<input> filtre uniquement sur le "title" du projet
        const matchesTitle =
            !query || project.title?.toLowerCase().includes(query);

        return matchesCategory && matchesTitle;
    });
});
</script>

<template>
    <UPageSection
        :ui="{
            container: 'pt-0!',
        }"
    >
        <div class="flex gap-3 items-end">
            <UFormField label="Catégories" orientation="horizontal">
                <USelect
                    v-model="selectedCategorie"
                    :items="allCategories"
                    class="min-w-32"
                />
            </UFormField>
            <UInput
                v-model="searchQuery"
                icon="i-lucide-search"
                size="md"
                variant="outline"
                placeholder="Recherche..."
                class="flex-1 w-full"
            />
            <UButton
                v-if="selectedCategorie !== 'Toutes' || searchQuery !== ''"
                icon="i-lucide-circle-x"
                color="neutral"
                variant="soft"
                @click="resetSearch()"
                class="cursor-pointer"
            />
        </div>

        <ProjectsItem
            v-if="sortedProjects.length > 0"
            v-for="(project, index) in sortedProjects"
            :key="project.title"
            :project
            :index
        />


        <UAlert
            v-else
            color="neutral"
            variant="soft"
            title="Aucun projets trouvé"
            description="La liste des projets est vide."
            :ui="{
                title: 'text-center',
                description: 'text-center',
            }"
        />


        <!--

        <Motion
            v-if="sortedProjects.length > 0"
            v-for="(project, index) in sortedProjects"
            :key="project.title"
            :initial="{ opacity: 0, transform: 'translateY(10px)' }"
            :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
            :transition="{ delay: 0.2 * index }"
            :in-view-options="{ once: true }"
        >
            <UBlogPost
                v-bind="project"
                orientation="horizontal"
                :reverse="index % 2 === 1"
                target="_blank"
                :ui="{
                    image: 'object-cover object-center',
                }"
            >
                <template #badge>
                    <div class="flex gap-2">
                        <UBadge
                            v-for="(badge, index) in project.badges"
                            :label="badge"
                            variant="outline"
                            color="neutral"
                        />
                    </div>
                </template>
            </UBlogPost>
        </Motion>

        <UAlert
            v-else
            color="neutral"
            variant="soft"
            title="Aucun projets trouvé"
            description="La liste des projets est vide."
            :ui="{
                title: 'text-center',
                description: 'text-center',
            }"
        />

        -->
    </UPageSection>
</template>
