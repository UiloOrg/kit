<script setup lang="ts">
import type { Slots, UAppFooterProps } from './app-shell.types';

withDefaults(defineProps<UAppFooterProps>(), {
  height: '60px',
  tag: 'footer',
});

defineOptions({ name: 'UAppFooter' });

defineSlots<Slots>();
</script>

<template>
  <component :is="tag" class="u-app-footer" :style="{ height }">
    <slot />
  </component>
</template>

<style scoped>
.u-app-footer {
  flex-shrink: 0;
  box-sizing: border-box;
  padding: 0 var(--uilo-space-6);
}
</style>
