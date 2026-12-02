# Icons and typography

<PackageDocLink
  title="Icon API and all preset icons"
  href="/components/icon"
  description="Props, slots, and the preset icon list live in the component docs."
/>

<PackageDocLink
  title="Typography variants and API"
  href="/components/typography"
  description="Variants, props, and examples live in the component docs."
/>

## Icons

`UIcon` renders preset SVGs on a 24×24 grid with a 2px stroke, or your own SVG through the default slot.

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
</script>

<template>
  <UIcon name="search" label="Search" />
  <UIcon name="settings" size="lg" />
  <UIcon name="check" :size="16" color="var(--uilo-color-state-success)" label="Done" />
</template>
```

See the [component docs](/components/icon) for props, slots, and the full preset icon list.

Rules:

- Pass `label` for standalone meaning, e.g. icon-only buttons.
- Omit `label` for decorative icons next to text.
- Use preset names before creating custom SVGs.
- Do not use emoji as icons.

## Typography

`UTypography` maps the type scale to semantic roles. See the [component docs](/components/typography) for variants, props, and examples.

```vue
<script setup lang="ts">
import { UTypography } from '@uilo/kit-typography';
</script>

<template>
  <UTypography variant="h1" as="h2">Release settings</UTypography>
  <UTypography>Body copy stays at 13px for desktop density.</UTypography>
  <UTypography variant="caption">Changes apply on the next launch.</UTypography>
</template>
```

## Rules

- One `h1` per page; do not skip heading levels.
- Body copy stays at 13px; use `caption` for helper text, not for main content.
- Weights are 400, 500, and 600 only.
- Use tabular numbers for tables and metrics.

<script setup>
import PackageDocLink from '../.vitepress/components/PackageDocLink.vue';
</script>
