<script setup lang="ts">
const { data: page } = await useAsyncData("blog", () => {
    return queryCollection("blog").path("/blog").first();
});
if (!page.value) {
    throw createError({
        statusCode: 404,
        statusMessage: "Page not found",
        fatal: true,
    });
}

const title = page.value?.seo?.title || page.value?.title;
const description = page.value?.seo?.description || page.value?.description;

useSeoMeta({
    title,
    ogTitle: title,
    description,
    ogDescription: description,
});

defineOgImage("Portfolio", { title, description });
</script>

<template>
    <UPage v-if="page">
        <BlogHero :page/>
        <BlogArticlesList :page/>
    </UPage>
</template>
