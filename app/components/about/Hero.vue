<script setup lang="ts">
import type { AboutCollectionItem } from "@nuxt/content";

defineProps<{
    page: AboutCollectionItem;
}>();
</script>

<template>
    <UPageHero
        :title="page.title"
        orientation="horizontal"
        :reverse="true"
        :ui="{
            container:
                'lg:flex sm:flex-row items-center pb-0 sm:pb-0 lg:pb-0 px-0!',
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
</template>
