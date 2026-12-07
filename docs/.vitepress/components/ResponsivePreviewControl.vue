<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { USelect, type SelectOption } from '@uilo/kit-select';
import { useData } from 'vitepress';
import { computed } from 'vue';

import { DEVICE_PRESETS, devicePreviewMessages, type DevicePreset } from './device-preview/i18n';

const props = defineProps<{
  enabled: boolean;
  device: DevicePreset['id'];
}>();

const emit = defineEmits<{
  'update:enabled': [value: boolean];
  'update:device': [value: DevicePreset['id']];
}>();

const { lang } = useData();
const messages = computed(() => devicePreviewMessages(lang.value));

const deviceOptions = computed<SelectOption[]>(() =>
  DEVICE_PRESETS.map((preset) => ({
    label: messages.value[preset.labelKey],
    value: preset.id,
  })),
);

const selectDevice = (value: string | number | (string | number)[]): void => {
  const id = Array.isArray(value) ? value[0] : value;
  const next = DEVICE_PRESETS.find((preset) => preset.id === id);
  if (next) emit('update:device', next.id);
};
</script>

<template>
  <div class="responsive-preview">
    <UButton
      class="responsive-preview__toggle"
      :class="{ 'is-active': props.enabled }"
      variant="ghost"
      size="md"
      :aria-pressed="props.enabled"
      :aria-label="messages.trigger"
      :title="messages.triggerHint"
      @click="emit('update:enabled', !props.enabled)"
    >
      <template #icon>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <rect x="2.5" y="4" width="13" height="9.5" rx="1.5" />
          <path d="M6.5 18h5M9 13.5V18" />
          <rect x="15.5" y="8" width="6" height="12" rx="1.5" />
        </svg>
      </template>
      <span class="responsive-preview__label">{{ messages.trigger }}</span>
    </UButton>
    <span v-if="props.enabled" class="responsive-preview__device">
      <USelect
        :model-value="props.device"
        :options="deviceOptions"
        size="md"
        :aria-label="messages.deviceGroup"
        @update:model-value="selectDevice"
      />
    </span>
  </div>
</template>

<style scoped>
.responsive-preview {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: var(--uilo-space-2);
}

.responsive-preview__toggle {
  flex: none;
  gap: var(--uilo-space-2);
}

.responsive-preview__toggle.is-active {
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-subtle-fg);
}

.responsive-preview__device {
  display: block;
  flex: none;
  width: 118px;
}

.responsive-preview__toggle svg {
  width: 16px;
  height: 16px;
  flex: none;
}

.responsive-preview__toggle path,
.responsive-preview__toggle rect {
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.5;
}

@media (max-width: 1024px) {
  .responsive-preview__label {
    display: none;
  }
}

@media (max-width: 768px) {
  .responsive-preview__device {
    width: 104px;
  }
}
</style>
