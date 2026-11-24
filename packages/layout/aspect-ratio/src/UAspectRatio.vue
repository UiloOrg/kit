<script setup lang="ts">
import type { Slots, UAspectRatioProps } from './aspect-ratio.types';

const props = withDefaults(defineProps<UAspectRatioProps>(), {
  ratio: 16 / 9,
  tag: 'div',
});

defineOptions({ name: 'UAspectRatio' });

defineSlots<Slots>();
</script>

<template>
  <component :is="tag" class="u-aspect-ratio" :style="{ aspectRatio: String(props.ratio) }">
    <slot />
  </component>
</template>

<style scoped>
.u-aspect-ratio {
  display: grid;
  width: 100%;
  overflow: hidden;
  grid-template-areas: 'content';
}

.u-aspect-ratio > :deep(*) {
  min-width: 0;
  min-height: 0;
  grid-area: content;
}
</style>
