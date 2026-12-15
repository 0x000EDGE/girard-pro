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
        <UPageHero
            :title="page.title"
            orientation="horizontal"
            :reverse="true"
            :ui="{
                container:
                    'lg:flex sm:flex-row items-center pb-0 sm:pb-0 lg:pb-0 px-0',
                title: 'mx-0! text-left',
                description: 'mx-0! text-left',
                links: 'justify-start',
            }"
        >
            <template #description>
                <p v-for="p in page.presentation" class="mb-3 text-justify">
                    {{ p }}
                </p>
            </template>
            <img
                class="object-cover w-96 rounded-lg"
                :src="page.hero.image.src"
                :alt="page.hero.image.alt"
            />
        </UPageHero>
        <UPageSection
            :ui="{
                container: 'py-0!',
            }"
        >
            <LandingWorkExperience :page />
        </UPageSection>

        <UPageSection :ui="{ container: 'px-0' }">
            <UPageCTA v-bind="page.cta" :orientation="horizontal" />
        </UPageSection>

        <!--
        <UPageCTA
            title="Trusted and supported by our amazing community"
            description="We've built a strong, lasting partnership. Their trust is our driving force, propelling us towards shared success."
            variant="soft"
            :links="links"
          />
          -->
    </UPage>
</template>
