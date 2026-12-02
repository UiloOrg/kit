<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

defineProps<{
  href: string;
  title: string;
  description?: string;
}>();

const { lang } = useData();
const label = computed(() => (lang.value.startsWith('en') ? 'Component docs' : '组件文档'));
</script>

<template>
  <a class="package-doc-link" :href="href">
    <span class="package-doc-link__main">
      <span class="package-doc-link__label">{{ label }}</span>
      <span class="package-doc-link__title">{{ title }}</span>
      <span v-if="description" class="package-doc-link__desc">{{ description }}</span>
    </span>
    <span class="package-doc-link__arrow" aria-hidden="true">→</span>
  </a>
</template>

<style scoped>
.package-doc-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-4);
  margin: var(--uilo-space-4) 0 var(--uilo-space-6);
  padding: var(--uilo-space-3) var(--uilo-space-4);
  border: 1px solid color-mix(in oklch, var(--uilo-color-action-primary) 35%, transparent);
  border-radius: var(--uilo-radius-lg);
  background: color-mix(in oklch, var(--uilo-color-action-primary) 7%, transparent);
  text-decoration: none;
  transition:
    border-color 0.15s ease,
    background 0.15s ease;
}

.package-doc-link:hover {
  border-color: var(--uilo-color-action-primary);
  background: color-mix(in oklch, var(--uilo-color-action-primary) 12%, transparent);
}

.package-doc-link__main {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  min-width: 0;
}

.package-doc-link__label {
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-semibold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.package-doc-link__title {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-normal);
}

.package-doc-link__desc {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-normal);
}

.package-doc-link__arrow {
  flex: none;
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-16);
  line-height: 1;
}
</style>
