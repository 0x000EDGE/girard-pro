<script setup lang="ts">
import { translateAxis } from "motion-v";

const { data: page } = await useAsyncData("accueil", () => {
    return queryCollection("accueil").first();
});
if (!page.value) {
    throw createError({
        statusCode: 404,
        statusMessage: "Page not found",
        fatal: true,
    });
}

useSeoMeta({
    title: page.value?.seo.title || page.value?.title,
    ogTitle: page.value?.seo.title || page.value?.title,
    description: page.value?.seo.description || page.value?.description,
    ogDescription: page.value?.seo.description || page.value?.description,
    ogImage: "https://ui.nuxt.com/assets/templates/nuxt/portfolio-light.png",
});
</script>

<template>
    <UPage v-if="page">
        <AccueilHero :page/>
        <AccueilLatestProjects :page />
        <AccueilLatestArticles :page />
    </UPage>
</template>
