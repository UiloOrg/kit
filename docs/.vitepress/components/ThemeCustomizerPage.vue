<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

import { themeMessages } from './theme-customizer/i18n';

const { lang } = useData();
const messages = computed(() => themeMessages(lang.value));
</script>

<template>
  <section class="page-theme-page" :aria-label="messages.overviewTitle">
    <div class="page-theme-page__overview-list"><slot /></div>
  </section>
</template>

<style scoped>
.page-theme-page,
.page-theme-page__overview-list {
  min-width: 0;
}
</style>
