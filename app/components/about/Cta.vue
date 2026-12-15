<script setup lang="ts">
import type { AboutCollectionItem } from "@nuxt/content";

defineProps<{
    page: AboutCollectionItem;
}>();
</script>

<template>
    <UPageSection :ui="{ container: 'px-0! pt-16!' }">
        <UPageCTA
            orientation="horizontal"
            :title="page.cta.title"
            :description="page.cta.description"
            :variant="page.cta.variant"
            :links="page.cta.links"
        >
            <img
                  src="https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE="
                  alt="Illustration"
                  class="w-full rounded-lg"
                  loading="lazy"
                />
        </UPageCTA>
    </UPageSection>
</template>
