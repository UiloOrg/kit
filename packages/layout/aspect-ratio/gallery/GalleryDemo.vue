<script setup lang="ts">
import { UAspectRatio } from '@uilo/kit-aspect-ratio';
</script>

<template>
  <div class="gallery-demo">
    <UAspectRatio :ratio="1" class="box">
      <div class="box__inner" />
    </UAspectRatio>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  width: 180px;
  padding: var(--uilo-space-3);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.box {
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-subtle);
}

.box__inner {
  width: 100%;
  height: 100%;
  background: var(--uilo-color-bg-canvas);
}
</style>
