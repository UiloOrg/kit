<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { UButton } from '@uilo/kit-button';
import { UCard } from '@uilo/kit-card';
import { UInput } from '@uilo/kit-input';
import { UProgress } from '@uilo/kit-progress';
import { USwitch } from '@uilo/kit-switch';
import { ref } from 'vue';

import type { HomeCopy } from '../home-copy';

defineProps<{
  copy: HomeCopy['hero'];
}>();

const input = ref('');
const enabled = ref(true);
</script>

<template>
  <UCard variant="raised" padding="md">
    <template #header>
      <div class="preview-header">
        <div>
          <h3 class="preview-title">{{ copy.cardTitle }}</h3>
          <p class="preview-desc">{{ copy.cardBody }}</p>
        </div>
        <UBadge variant="success" :label="copy.cardBadge" />
      </div>
    </template>
    <div class="preview-form">
      <UInput v-model="input" :placeholder="copy.cardInput" />
      <div class="preview-row">
        <span>{{ copy.cardSwitch }}</span>
        <USwitch v-model="enabled" :label="copy.cardSwitch" />
      </div>
      <UProgress :value="72" :label="copy.progressLabel" show-label />
      <UButton variant="primary" block>{{ copy.cardAction }}</UButton>
    </div>
    <div class="preview-list">
      <p class="preview-list__title">{{ copy.listTitle }}</p>
      <div v-for="row in copy.listRows" :key="row.name" class="preview-list__row">
        <span class="preview-list__name">{{ row.name }}</span>
        <span class="preview-list__version">{{ row.version }}</span>
        <UBadge variant="success" :label="row.status" />
      </div>
    </div>
  </UCard>
</template>

<style scoped>
.preview-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--uilo-space-4);
}

.preview-title {
  margin: 0 0 var(--uilo-space-1);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-semibold);
}

.preview-desc {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
}

.preview-form {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
  margin-top: var(--uilo-space-1);
}

.preview-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.preview-list {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  margin-top: var(--uilo-space-4);
  padding-top: var(--uilo-space-3);
  border-top: 1px solid var(--uilo-color-border-subtle);
}

.preview-list__title {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.preview-list__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: var(--uilo-space-2);
  font-size: var(--uilo-font-size-12);
}

.preview-list__name {
  overflow: hidden;
  color: var(--uilo-color-text-primary);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.preview-list__version {
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-mono);
}
</style>
