<script setup lang="ts">
import { computed } from 'vue';

import type { Slots, UAppShellProps } from './app-shell.types';

const props = withDefaults(defineProps<UAppShellProps>(), {
  direction: 'auto',
  tag: 'div',
});

defineOptions({ name: 'UAppShell' });

const slots = defineSlots<Slots>();

const childName = (node: unknown): string | undefined => {
  const type = (node as { type?: { __name?: string; name?: string } } | null)?.type;
  return type?.__name ?? type?.name;
};

const vertical = computed(() => {
  if (props.direction === 'vertical') return true;
  if (props.direction === 'horizontal') return false;
  return (slots.default?.() ?? []).some(
    (node) => childName(node) === 'UAppHeader' || childName(node) === 'UAppFooter',
  );
});
</script>

<template>
  <component :is="tag" class="u-app-shell" :class="{ 'u-app-shell--vertical': vertical }">
    <slot />
  </component>
</template>

<style scoped>
.u-app-shell {
  display: flex;
  flex: 1;
  flex-direction: row;
  flex-basis: auto;
  box-sizing: border-box;
  min-width: 0;
}

.u-app-shell--vertical {
  flex-direction: column;
}
</style>
