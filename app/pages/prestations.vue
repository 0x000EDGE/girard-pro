<script setup>
const { data: page } = await useAsyncData("prestations", () => {
    return queryCollection("prestations").first();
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
</script>

<template>
    <PrestationsHero :page />
    <PrestationsList :page />
</template>
