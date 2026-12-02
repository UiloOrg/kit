# Composition

Most product screens are a few repeating patterns. These examples combine components without wrapping them in a new abstraction.

## Form field

`UForm` owns submit and validation; `UFormField` wires labels, hints, errors, and `aria-describedby`.

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UForm } from '@uilo/kit-form';
import { UFormField } from '@uilo/kit-form-field';
import { UInput } from '@uilo/kit-input';
import { ref } from 'vue';

const name = ref('');
const submit = (): void => {};
</script>

<template>
  <UForm label-position="top" @submit="submit">
    <UFormField
      v-slot="{ describedBy, required }"
      label="Application name"
      hint="Lowercase letters, digits and dots"
      required
      html-for="app-name"
    >
      <UInput id="app-name" v-model="name" :required="required" :aria-describedby="describedBy" />
    </UFormField>
    <UButton type="submit" variant="primary">Save</UButton>
  </UForm>
</template>
```

## Data table

Keep cell rendering in the table slot; use `UBadge` for state instead of color alone.

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: 'Application' },
  { key: 'version', title: 'Version', width: '120px' },
  { key: 'status', title: 'Status', width: '120px' },
];

const rows: TableRow[] = [
  { id: 1, name: 'Uilo Hub', version: '0.2.0', status: 'running' },
  { id: 2, name: 'Uilo Launcher', version: '0.2.0', status: 'stopped' },
];
</script>

<template>
  <UTable :columns="columns" :rows="rows" row-key="id" striped bordered>
    <template #cell="{ column, value }">
      <UBadge
        v-if="column.key === 'status'"
        :variant="value === 'running' ? 'success' : 'neutral'"
        :label="value === 'running' ? 'Running' : 'Stopped'"
      />
      <template v-else>{{ value }}</template>
    </template>
  </UTable>
</template>
```

## Overlay on a trigger

Overlays accept a trigger slot and manage focus and `Esc` for you.

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UTooltip } from '@uilo/kit-tooltip';
</script>

<template>
  <UTooltip content="View the current version and changelog">
    <UButton size="sm">Version details</UButton>
  </UTooltip>
</template>
```

Do not place overlays inside `overflow: hidden` containers; the managed overlay root avoids clipping.

## Layout blocks

Split a screen into blocks — toolbar, list, detail, empty state — and compose them with layout primitives:

```vue
<template>
  <div class="page">
    <header class="page__toolbar">Toolbar</header>
    <main class="page__body">Content</main>
  </div>
</template>

<style scoped>
.page {
  display: grid;
  grid-template-rows: auto 1fr;
  min-height: 0;
}

.page__toolbar {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
  padding: var(--uilo-space-3) var(--uilo-space-4);
  border-bottom: 1px solid var(--uilo-color-border-subtle);
}

.page__body {
  min-height: 0;
  padding: var(--uilo-space-4);
  overflow: auto;
}
</style>
```

## Next

- [Layout and density](/guide/layout)
- [Accessibility](/guide/accessibility)
- [Components](/components/)
