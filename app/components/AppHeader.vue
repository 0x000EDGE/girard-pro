<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

defineProps<{
    links: NavigationMenuItem[];
}>();

const isOpen = ref(false);
</script>

<template>
    <header
        class="fixed top-2 sm:top-4 right-2 sm:inset-x-0 sm:mx-auto w-fit max-w-[calc(100vw-1rem)] z-50"
    >
        <!-- Version Desktop -->
        <UNavigationMenu
            :items="links"
            variant="link"
            color="primary"
            class="hidden sm:flex bg-muted/80 backdrop-blur-sm rounded-full px-4 border border-muted/50 shadow-lg shadow-neutral-950/5"
            :ui="{
                link: 'px-2 py-1',
            }"
        >
            <template #list-trailing>
                <ColorModeButton />
            </template>
        </UNavigationMenu>

        <!-- Version Mobile (Bouton burger uniquement) -->
        <div
            class="flex sm:hidden items-center bg-muted/80 backdrop-blur-sm rounded-full p-1 border border-muted/50 shadow-lg shadow-neutral-950/5"
        >
            <USlideover v-model:open="isOpen" title="Navigation">
                <UButton
                    icon="i-lucide-menu"
                    color="neutral"
                    variant="ghost"
                    size="sm"
                    class="rounded-full"
                    aria-label="Ouvrir le menu"
                />

                <template #body>
                    <UNavigationMenu
                        :items="links"
                        orientation="vertical"
                        variant="link"
                        color="primary"
                        class="w-full"
                        @click="isOpen = false"
                    />
                </template>

                <template #footer>
                    <div class="flex items-center justify-between w-full">
                        <span class="text-sm text-muted">Thème</span>
                        <ColorModeButton />
                    </div>
                </template>
            </USlideover>
        </div>
    </header>
</template>
