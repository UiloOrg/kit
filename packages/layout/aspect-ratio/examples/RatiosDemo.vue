<script setup lang="ts">
import { UAspectRatio } from '@uilo/kit-aspect-ratio';

const ratios = [
  { label: '4 : 3', ratio: 4 / 3 },
  { label: '1 : 1', ratio: 1 },
  { label: '21 : 9', ratio: 21 / 9 },
];
</script>

<template>
  <div class="ratios-demo">
    <UAspectRatio v-for="item in ratios" :key="item.label" :ratio="item.ratio" class="ratio">
      <div class="ratio__content">{{ item.label }}</div>
    </UAspectRatio>
  </div>
</template>

<style scoped>
.ratios-demo {
  display: flex;
  align-items: flex-start;
  gap: var(--uilo-space-4);
}

.ratio {
  flex: 1;
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-subtle);
}

.ratio__content {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
}
</style>
