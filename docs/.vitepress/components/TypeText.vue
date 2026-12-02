<script setup lang="ts">
import { computed } from 'vue';

import DocLink from './DocLink.vue';

const props = defineProps<{
  text: string;
  links?: Record<string, string> | undefined;
}>();

const parts = computed(() =>
  props.text
    .split(/([A-Z][A-Za-z0-9_]*)/g)
    .filter(Boolean)
    .map((text) => ({ text, href: props.links?.[text] })),
);
</script>

<template>
  <code>
    <template v-for="(part, index) in parts" :key="`${part.text}-${index}`">
      <DocLink v-if="part.href" :href="part.href">{{ part.text }}</DocLink>
      <template v-else>{{ part.text }}</template>
    </template>
  </code>
</template>
