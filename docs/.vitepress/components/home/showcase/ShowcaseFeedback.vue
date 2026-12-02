<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { UProgress } from '@uilo/kit-progress';

import type { HomeCopy } from '../../home-copy';

defineProps<{
  labels: HomeCopy['showcase']['preview'];
}>();
</script>

<template>
  <div class="showcase-feedback">
    <UProgress :value="72" :label="labels.progress" show-label />
    <UProgress indeterminate :label="labels.progress" />
    <div class="showcase-feedback__row">
      <UBadge variant="success" :label="labels.done" />
    </div>
  </div>
</template>

<style scoped>
.showcase-feedback {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.showcase-feedback__row {
  display: flex;
  align-items: center;
}
</style>
