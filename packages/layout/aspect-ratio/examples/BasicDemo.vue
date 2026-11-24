<script setup lang="ts">
import { UAspectRatio } from '@uilo/kit-aspect-ratio';
</script>

<template>
  <UAspectRatio :ratio="16 / 9" class="ratio-demo">
    <div class="ratio-demo__content">16 : 9</div>
  </UAspectRatio>
</template>

<style scoped>
.ratio-demo {
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-subtle);
}

.ratio-demo__content {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
}
</style>
