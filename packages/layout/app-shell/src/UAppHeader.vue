<script setup lang="ts">
import type { Slots, UAppHeaderProps } from './app-shell.types';

withDefaults(defineProps<UAppHeaderProps>(), {
  height: '60px',
  tag: 'header',
});

defineOptions({ name: 'UAppHeader' });

defineSlots<Slots>();
</script>

<template>
  <component :is="tag" class="u-app-header" :style="{ height }">
    <slot />
  </component>
</template>

<style scoped>
.u-app-header {
  flex-shrink: 0;
  box-sizing: border-box;
  padding: 0 var(--uilo-space-6);
}
</style>
