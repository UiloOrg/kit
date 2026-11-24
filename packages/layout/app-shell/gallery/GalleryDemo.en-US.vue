<script setup lang="ts">
import { UAppAside, UAppFooter, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
</script>

<template>
  <div class="gallery-demo">
    <UAppShell class="shell">
      <UAppHeader class="header" height="18px" />
      <UAppShell>
        <UAppAside class="aside" width="40px" />
        <UAppMain class="main" />
      </UAppShell>
      <UAppFooter class="footer" height="14px" />
    </UAppShell>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  display: flex;
  width: 180px;
  height: 120px;
  padding: var(--uilo-space-2);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.shell {
  flex: 1;
  overflow: hidden;
  border-radius: var(--uilo-radius-md);
}

.header,
.footer,
.aside {
  background: var(--uilo-color-bg-subtle);
}

.main {
  background: var(--uilo-color-bg-canvas);
}
</style>
