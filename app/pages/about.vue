<script setup>
const { data: page } = await useAsyncData("about", () => {
    return queryCollection("about").first();
});

if (!page.value) {
    throw createError({
        statusCode: 404,
        statusMessage: "Page not found",
        fatal: true,
    });
}

const { global } = useAppConfig();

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
        <AboutHero :page />
        <AboutExperience :page />
        <AboutCta :page />
    </UPage>
</template>
