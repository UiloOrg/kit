<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { UTag } from '@uilo/kit-tag';

import { kitVersion } from '../kit-meta';

import type { HomeCopy } from '../../home-copy';

defineProps<{
  labels: HomeCopy['showcase']['preview'];
}>();
</script>

<template>
  <div class="showcase-states">
    <div class="showcase-states__tags">
      <UTag>v{{ kitVersion }}</UTag>
      <UTag variant="brand">Desktop</UTag>
      <UTag variant="info">Beta</UTag>
    </div>
    <div class="showcase-states__badges">
      <UBadge variant="success" :label="labels.running" />
      <UBadge :label="labels.stopped" />
    </div>
  </div>
</template>

<style scoped>
.showcase-states {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.showcase-states__tags,
.showcase-states__badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}
</style>
