# UAspectRatio Aspect ratio

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Constrains content to a fixed aspect ratio; height follows the container width.

- Category：Layout
- Since：0.1.0
- Repository：[UiloOrg/kit-aspect-ratio](https://github.com/UiloOrg/kit-aspect-ratio)

## Install

```bash
pnpm add @uilo/kit-aspect-ratio
```

## Usage

```vue
<script setup lang="ts">
import { UAspectRatio } from '@uilo/kit-aspect-ratio';
</script>

<template>
  <UAspectRatio :ratio="16 / 9" class="ratio-demo">
    <div class="ratio-demo__content">16 : 9</div>
  </UAspectRatio>
</template>

<style scoped>
.ratio-demo {
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-subtle);
}

.ratio-demo__content {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
}
</style>
```

## Examples

- `BasicDemo.vue`: Basic usage
- `RatiosDemo.vue`: Common ratios

## API

### Props

| Prop     | Type     | Default  | Description                    |
| -------- | -------- | -------- | ------------------------------ |
| `ratio?` | `number` | `16 / 9` | Aspect ratio (width / height). |
| `tag?`   | `string` | `'div'`  | Root element tag.              |

### Slots

| Slot      | Payload | Description                    |
| --------- | ------- | ------------------------------ |
| `default` | —       | Content filling the ratio box. |
