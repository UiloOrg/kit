<script setup lang="ts">
import { computed } from 'vue';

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

const external = (href: string): boolean => /^https?:\/\//.test(href);
</script>

<template>
  <code>
    <template v-for="(part, index) in parts" :key="`${part.text}-${index}`">
      <a
        v-if="part.href"
        :href="part.href"
        :target="external(part.href) ? '_blank' : undefined"
        :rel="external(part.href) ? 'noreferrer' : undefined"
        >{{ part.text }}</a
      >
      <template v-else>{{ part.text }}</template>
    </template>
  </code>
</template>
