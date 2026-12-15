<script setup lang="ts">
import type { AccueilCollectionItem } from "@nuxt/content";

defineProps<{
    page: AccueilCollectionItem;
}>();
</script>

<template>
    <UPageHero orientation="horizontal" class="h-[calc(100vh-40px)] flex items-center!">
        <template #title>
            <Motion
                :initial="{
                    opacity: 0,
                    transform: 'translateX(-20px)',
                }"
                :animate="{
                    opacity: 1,
                    transform: 'translateX(0)',
                }"
                :transition="{
                    duration: 0.6,
                    delay: 0.1,
                }"
            >
                <span>{{ page.title.split(" ")[0] }} <span class="text-primary">{{ page.title.split(" ")[1]}}</span> </span>
            </Motion>
        </template>

        <template #description>
            <Motion
                :initial="{
                    opacity: 0,
                    transform: 'translateX(-20px)',
                }"
                :animate="{
                    opacity: 1,
                    transform: 'translateX(0)',
                }"
                :transition="{
                    duration: 0.6,
                    delay: 0.3,
                }"
            >
                {{ page.description }}
            </Motion>
        </template>
        <template #default>
            <Motion
                :initial="{
                    opacity: 0,
                    transform: 'translateX(20px)',
                }"
                :animate="{
                    opacity: 1,
                    transform: 'translateX(0)',
                }"
                :transition="{
                    duration: 0.6,
                    delay: 0.3,
                }"
            >
                <img
                    class=""
                    :src="page.hero.image.src"
                    :alt="page.hero.image.alt"
                />
            </Motion>
        </template>
    </UPageHero>
</template>
