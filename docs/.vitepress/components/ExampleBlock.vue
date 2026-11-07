<script setup lang="ts">
import { useData } from 'vitepress';
import { computed, ref } from 'vue';

defineProps<{ source: string }>();
const open = ref(false);
const { lang } = useData();
const labels = computed(() =>
  lang.value.startsWith('en')
    ? { show: 'View code', hide: 'Hide code' }
    : { show: '查看代码', hide: '收起代码' },
);
</script>

<template>
  <div class="example">
    <div class="example__preview"><slot /></div>
    <button type="button" class="example__toggle" @click="open = !open">
      {{ open ? labels.hide : labels.show }}
    </button>
    <pre v-if="open" class="example__code"><code>{{ source }}</code></pre>
  </div>
</template>

<style scoped>
.example {
  margin: var(--uilo-space-3) 0 var(--uilo-space-6);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
  overflow: hidden;
}

.example__preview {
  padding: var(--uilo-space-6);
  background: var(--uilo-color-bg-surface);
}

.example__toggle {
  padding: var(--uilo-space-2) var(--uilo-space-4);
  border: 0;
  border-top: 1px solid var(--uilo-color-border-default);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  cursor: pointer;
  width: 100%;
  text-align: left;
}

.example__code {
  margin: 0;
  padding: var(--uilo-space-4);
  border-top: 1px solid var(--uilo-color-border-default);
  background: var(--uilo-color-bg-canvas);
  overflow: auto;
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}
</style>
