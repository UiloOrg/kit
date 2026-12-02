<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UInput } from '@uilo/kit-input';
import { USwitch } from '@uilo/kit-switch';
import { ref } from 'vue';

import type { HomeCopy } from '../../home-copy';

defineProps<{
  labels: HomeCopy['showcase']['preview'];
}>();

const name = ref('');
const enabled = ref(true);
</script>

<template>
  <div class="showcase-form">
    <UInput v-model="name" :placeholder="labels.tableName" />
    <div class="showcase-form__row">
      <span>{{ labels.notify }}</span>
      <USwitch v-model="enabled" :label="labels.notify" />
    </div>
    <UButton variant="primary" size="sm" block>{{ labels.save }}</UButton>
  </div>
</template>

<style scoped>
.showcase-form {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.showcase-form__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
