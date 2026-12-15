<script setup lang="ts">
import type { BlogCollectionItem } from "@nuxt/content";

defineProps<{
    page: BlogCollectionItem;
}>();

const { data: posts } = await useAsyncData("articles", () =>
    queryCollection("articles").order("date", "DESC").all(),
);

if (!posts.value) {
    throw createError({
        statusCode: 404,
        statusMessage: "blogs posts not found",
        fatal: true,
    });
}
</script>

<template>
    <UPageSection
        :ui="{
            container: 'pt-0!',
        }"
    >
        <UBlogPosts orientation="vertical" v-if="posts">
            <BlogItem
                v-for="(post, index) in posts"
                :key="index"
                :post
                :index
            />
        </UBlogPosts>
    </UPageSection>
</template>
