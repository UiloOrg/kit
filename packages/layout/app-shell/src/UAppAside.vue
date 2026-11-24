<script setup lang="ts">
import type { Slots, UAppAsideProps } from './app-shell.types';

withDefaults(defineProps<UAppAsideProps>(), {
  width: '300px',
  tag: 'aside',
});

defineOptions({ name: 'UAppAside' });

defineSlots<Slots>();
</script>

<template>
  <component :is="tag" class="u-app-aside" :style="{ width }">
    <slot />
  </component>
</template>

<style scoped>
.u-app-aside {
  flex-shrink: 0;
  box-sizing: border-box;
  overflow: auto;
}
</style>
