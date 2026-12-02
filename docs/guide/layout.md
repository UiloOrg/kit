# Layout and density

Uilo Kit targets dense desktop interfaces. Layout primitives and spacing come from the same token scale as the components.

## Density

| Element      | Value      |
| ------------ | ---------- |
| Body text    | 13px / 1.5 |
| Controls sm  | 28px       |
| Controls md  | 32px       |
| Controls lg  | 36px       |
| Touch target | 44px       |

Use `sm` in toolbars and tables, `md` by default, `lg` for primary forms. Do not mix more than two control sizes in one region.

## Spacing

The scale is `4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64`. Prefer `gap` over margins.

| Context              | Spacing |
| -------------------- | ------- |
| Inline icon and text | 8       |
| Form field gap       | 16      |
| Card padding         | 16 / 24 |
| Section gap          | 32 / 48 |
| Page padding         | 24 / 32 |

## Page shell

```vue
<script setup lang="ts">
import { UAppAside, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
</script>

<template>
  <UAppShell class="shell">
    <UAppHeader class="shell__header">Workspace</UAppHeader>
    <UAppShell>
      <UAppAside class="shell__aside" width="240px">Navigation</UAppAside>
      <UAppMain class="shell__main">Content</UAppMain>
    </UAppShell>
  </UAppShell>
</template>

<style scoped>
.shell {
  height: 320px;
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
  overflow: hidden;
}

.shell__header {
  border-bottom: 1px solid var(--uilo-color-border-subtle);
}

.shell__aside {
  padding: var(--uilo-space-4);
  border-right: 1px solid var(--uilo-color-border-subtle);
}

.shell__main {
  padding: var(--uilo-space-6);
  background: var(--uilo-color-bg-canvas);
}
</style>
```

## Content width

| Surface          | Width            |
| ---------------- | ---------------- |
| Settings panel   | 560 / 720px      |
| Documentation    | 760px text width |
| Full application | 1200 / 1440px    |

Sidebars use 240 or 280px. Keep a 24–32px content padding and let the layout collapse to one column below 960px.

## Responsive rules

- Collapse navigation before shrinking content.
- Keep tables scrollable instead of squeezing columns.
- Stack form actions below 640px.
- Never shrink controls below 28px on desktop or 44px touch targets on mobile.

## Next

- [Design tokens](/guide/tokens)
- [Icons and typography](/guide/icons-typography)
- [Composition](/guide/composition)
