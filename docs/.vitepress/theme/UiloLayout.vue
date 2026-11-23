<script setup lang="ts">
import { useData } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import { computed } from 'vue';

const { Layout } = DefaultTheme;
const { frontmatter } = useData();
const isPlayground = computed(() => frontmatter.value.pageClass === 'playground-page');
</script>

<template>
  <Layout>
    <template #nav-bar-content-before>
      <div v-if="isPlayground" id="pg-nav-slot" class="pg-nav-slot" />
    </template>
  </Layout>
</template>
