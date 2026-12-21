---
name: uilo-kit-avatar
description: "Image avatar with text fallback, sizes, shapes and presence."
---
# UAvatar Avatar

- Package: `@uilo/kit-avatar`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/avatar
- Category: Basic

Image avatar with text fallback, sizes, shapes and presence.

## Install

```bash
pnpm add @uilo/kit-avatar
```

## Usage

```ts
import { UAvatar } from '@uilo/kit-avatar';
```

## Examples

### Sizes, shapes and presence

```vue
<script setup lang="ts">
import { UAvatar } from '@uilo/kit-avatar';

const avatar =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="%234F7CFF"/><circle cx="40" cy="32" r="14" fill="white"/><rect x="18" y="50" width="44" height="22" rx="11" fill="white"/></svg>';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Example avatar</h3>
      <UAvatar :src="avatar" :size="72" shape="circle" status="online" alt="Example avatar" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Example avatar 2</h3>
      <UAvatar :src="avatar" size="lg" status="busy" alt="Example avatar" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Medium size</h3>
      <UAvatar name="Wang" size="md" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Text avatar</h3>
      <UAvatar name="An" shape="square" status="offline" alt="An" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### Image fit and fallback

```vue
<script setup lang="ts">
import { UAvatar } from '@uilo/kit-avatar';

const image =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 40 40%22%3E%3Crect width=%2240%22 height=%2240%22 fill=%22%234F7CFF%22/%3E%3Ccircle cx=%2220%22 cy=%2216%22 r=%227%22 fill=%22white%22/%3E%3Cpath d=%22M8 36c2-8 8-11 12-11s10 3 12 11%22 fill=%22white%22/%3E%3C/svg%3E';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Image fit</h3>
      <UAvatar :src="image" alt="Sample avatar" name="Sample user" fit="contain" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Load error fallback</h3>
      <UAvatar src="/broken.png" name="Sample user" alt="Sample user" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Alt initial fallback</h3>
      <UAvatar src="/broken.png" alt="Ada Lovelace" />
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### Image, text fallback and custom slots

```vue
<script setup lang="ts">
import { UAvatar } from '@uilo/kit-avatar';

const avatar =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="%2322C55E"/><circle cx="40" cy="32" r="14" fill="white"/><rect x="18" y="50" width="44" height="22" rx="11" fill="white"/></svg>';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Example avatar</h3>
      <UAvatar :src="avatar" size="lg" alt="Example avatar" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Large size</h3>
      <UAvatar name="Wang" size="lg" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Custom content</h3>
      <UAvatar size="lg" alt="Custom content">
        <UAvatar name="In" size="sm" />
      </UAvatar>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## API

### Props

| Prop           | Type                                     | Default    | Description                                                          |
| -------------- | ---------------------------------------- | ---------- | -------------------------------------------------------------------- |
| `src?`         | `string`                                 | `''`       | Image source; falls back to text or slots when loading fails.        |
| `srcset?`      | `string`                                 | `''`       | Responsive image candidate set.                                      |
| `sizes?`       | `string`                                 | `''`       | Responsive image sizes hint.                                         |
| `draggable?`   | `boolean`                                | `true`     | Whether the image can be dragged.                                    |
| `crossOrigin?` | `'anonymous' \| 'use-credentials' \| ''` | `—`        | Image cross-origin setting.                                          |
| `loading?`     | `'eager' \| 'lazy'`                      | `—`        | Image loading strategy.                                              |
| `alt?`         | `string`                                 | `''`       | Alternative text; empty avatars are treated as decorative.           |
| `name?`        | `string`                                 | `''`       | Display name used to derive fallback text (last two characters).     |
| `size?`        | `AvatarSize \| number`                   | `'md'`     | Size token or pixel value; falls back to the global config, then md. |
| `shape?`       | `AvatarShape`                            | `'circle'` | Shape.                                                               |
| `fit?`         | `AvatarFit`                              | `'cover'`  | Image fit.                                                           |
| `status?`      | `AvatarStatus`                           | `—`        | Presence dot; omitted when not provided.                             |

### Events

| Event   | Payload          | Description                           |
| ------- | ---------------- | ------------------------------------- |
| `error` | `[event: Event]` | Emitted when the image fails to load. |

### Slots

| Slot       | Payload | Description                                           |
| ---------- | ------- | ----------------------------------------------------- |
| `default`  | —       | Custom content when no image is shown.                |
| `fallback` | —       | Fallback content when the image is missing or failed. |
| `status`   | —       | Custom presence indicator.                            |

### Type definitions

#### `AvatarSize`

Avatar size, corresponding to 32 / 40 / 56px.

```ts
'sm' | 'md' | 'lg';
```

#### `AvatarShape`

Avatar shape.

```ts
'circle' | 'square';
```

#### `AvatarFit`

Image fit.

```ts
'cover' | 'contain' | 'fill' | 'none';
```

#### `AvatarStatus`

Avatar online status.

```ts
'online' | 'offline' | 'busy';
```
