<script setup lang="ts">
import { UAppAside, UAppFooter, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { UMenu } from '@uilo/kit-menu';
import { computed, ref } from 'vue';

const items = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'orders', label: 'Orders' },
  { key: 'settings', label: 'Settings' },
];
const active = ref('dashboard');
const current = computed(() => items.find((item) => item.key === active.value)?.label ?? '');
</script>

<template>
  <UAppShell class="shell">
    <UAppHeader class="shell__header">Console</UAppHeader>
    <UAppShell>
      <UAppAside class="shell__aside" width="180px">
        <UMenu v-model="active" :items="items" label="Sidebar navigation" />
      </UAppAside>
      <UAppMain class="shell__main">Current page: {{ current }}</UAppMain>
    </UAppShell>
    <UAppFooter class="shell__footer">Uilo</UAppFooter>
  </UAppShell>
</template>

<style scoped>
.shell {
  height: 280px;
  overflow: hidden;
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.shell__header,
.shell__footer {
  display: flex;
  align-items: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.shell__aside {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.shell__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
