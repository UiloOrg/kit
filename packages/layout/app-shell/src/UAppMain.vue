<script setup lang="ts">
import type { Slots, UAppMainProps } from './app-shell.types';

withDefaults(defineProps<UAppMainProps>(), {
  tag: 'main',
});

defineOptions({ name: 'UAppMain' });

defineSlots<Slots>();
</script>

<template>
  <component :is="tag" class="u-app-main">
    <slot />
  </component>
</template>

<style scoped>
.u-app-main {
  display: block;
  flex: 1;
  flex-basis: auto;
  box-sizing: border-box;
  padding: var(--uilo-space-6);
  overflow: auto;
}
</style>
