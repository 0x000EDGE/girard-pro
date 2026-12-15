<script setup lang="ts">
import type { AccueilCollectionItem } from "@nuxt/content";

defineProps<{
    page: AccueilCollectionItem;
}>();

const { data: latestArticles } = await useAsyncData("latestArticles", () =>
    queryCollection("articles").order("date", "DESC").limit(3).all(),
);

</script>

<template>

<UPageSection :title="page.articles.title" :links="page.articles.links">
    <UBlogPosts>
        <BlogItem
            v-for="(post, index) in latestArticles"
            :key="index"
            :post
            :index
            vertical
        />
    </UBlogPosts>
</UPageSection>
</template>
