<script setup lang="ts">
import type { ArticlesCollectionItem } from "@nuxt/content";

const props = withDefaults(defineProps<{
    post: ArticlesCollectionItem
    index: number
    vertical?: boolean
}>(), {
    vertical: false,
});

</script>

<template>
<Motion
    :initial="{ opacity: 0, transform: 'translateY(10px)' }"
    :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
    :transition="{ delay: 0.2 * index }"
    :in-view-options="{ once: true }"
>
    <UBlogPost
        variant="outline"
        :orientation="vertical ? 'vertical' : 'horizontal'"
        :title="post.title"
        :description="post.description"
        :date="post.date"
        :badge="post.badge"
        :image="post.image"
        :to="post.path"
        :ui="{
            title: vertical ? 'line-clamp-1' : '',
            description: vertical ? 'line-clamp-2' : ''
          }"
    />
</Motion>
</template>
