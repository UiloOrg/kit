<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  href: string;
  target?: string | undefined;
  rel?: string | undefined;
}>();

const external = computed(() => /^https?:\/\//.test(props.href));
const target = computed(() => props.target ?? (external.value ? '_blank' : undefined));
const rel = computed(() => props.rel ?? (target.value === '_blank' ? 'noreferrer' : undefined));
</script>

<template>
  <a :href="href" :target="target" :rel="rel" class="doc-link"><slot /></a>
</template>

<style scoped>
.doc-link {
  color: var(--uilo-color-action-primary);
  text-decoration: none;
}

.doc-link:hover {
  text-decoration: underline;
}
</style>
