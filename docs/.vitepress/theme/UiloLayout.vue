<script setup lang="ts">
import { useData } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import { computed } from 'vue';

import DevicePreviewAside from '../components/DevicePreviewAside.vue';
import DevicePreviewToggle from '../components/DevicePreviewToggle.vue';
import ThemeCustomizerDock from '../components/ThemeCustomizerDock.vue';

const { Layout } = DefaultTheme;
const { frontmatter } = useData();
const isPlayground = computed(() => frontmatter.value.pageClass === 'playground-page');
</script>

<template>
  <Layout>
    <template #nav-bar-content-before>
      <div v-if="isPlayground" id="pg-nav-slot" class="pg-nav-slot" />
    </template>
    <template #nav-bar-content-after>
      <DevicePreviewToggle />
    </template>
    <template #layout-bottom>
      <DevicePreviewAside />
      <ThemeCustomizerDock />
    </template>
  </Layout>
</template>
