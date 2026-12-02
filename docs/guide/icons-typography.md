# Icons and typography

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

| Prop          | Description                                     |
| ------------- | ----------------------------------------------- |
| `name`        | Preset icon name                                |
| `size`        | `sm` (16) / `md` (20) / `lg` (24) or pixels     |
| `color`       | Any CSS color; inherits text color when omitted |
| `strokeWidth` | SVG stroke width                                |
| `spin`        | Continuous rotation for loading states          |
| `label`       | Accessible name; omitted icons are decorative   |

Rules:

- Pass `label` for standalone meaning, e.g. icon-only buttons.
- Omit `label` for decorative icons next to text.
- Use preset names before creating custom SVGs.
- Do not use emoji as icons.

## Typography

`UTypography` maps the type scale to semantic roles.

| Variant   | Role           | Size / line height |
| --------- | -------------- | ------------------ |
| `display` | Marketing hero | 32 / 40            |
| `h1`      | Page title     | 24 / 32            |
| `h2`      | Section title  | 20 / 28            |
| `h3`      | Subsection     | 16 / 24            |
| `body`    | Paragraph      | 13 / 19            |
| `caption` | Helper text    | 12 / 18            |
| `code`    | Inline code    | Mono, 12–13        |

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
