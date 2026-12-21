---
name: uilo-kit-result
description: "Displays empty, info, warning, error, success and loading states with one shared layout and action area."
---
# UResult Result

- Package: `@uilo/kit-result`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/result
- Category: Feedback

Displays empty, info, warning, error, success and loading states with one shared layout and action area.

## Install

```bash
pnpm add @uilo/kit-result
```

## Usage

```ts
import { UResult } from '@uilo/kit-result';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UResult } from '@uilo/kit-result';

const browse = (): void => undefined;
</script>

<template>
  <UResult
    status="empty"
    title="No apps yet"
    description="Install apps to launch and update them here."
    action-text="Browse marketplace"
    @action="browse"
  />
</template>
```

### Six states

```vue
<script setup lang="ts">
import { UResult } from '@uilo/kit-result';

const retry = (): void => undefined;
</script>

<template>
  <div class="result-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Empty</h3>
      <UResult status="empty" title="No data" description="The first record will appear here." />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Info</h3>
      <UResult
        status="info"
        title="Update available"
        description="Update to use the new features."
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Warning</h3>
      <UResult status="warning" title="Quota low" description="Free up space to continue." />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Error</h3>
      <UResult
        status="error"
        title="Load failed"
        description="Check your network and try again."
        action-text="Retry"
        @action="retry"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Success</h3>
      <UResult status="success" title="Saved" description="Your changes are synced." />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Loading</h3>
      <UResult status="loading" description="Loading, please wait" />
    </section>
  </div>
</template>

<style scoped>
.result-features {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

@media (width <= 640px) {
  .result-features {
    grid-template-columns: 1fr;
  }
}
</style>
```

### Visual variants

```vue
<script setup lang="ts">
import { UResult } from '@uilo/kit-result';

const illustration =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2371717a%22 stroke-width=%221.5%22%3E%3Crect x=%223%22 y=%223%22 width=%2218%22 height=%2218%22 rx=%223%22/%3E%3Cpath d=%22M7 15l3-3 3 3 4-4%22/%3E%3C/svg%3E';
</script>

<template>
  <div class="result-visuals">
    <section class="demo-item">
      <h3 class="demo-item__title">Custom image</h3>
      <UResult
        status="empty"
        title="Custom illustration"
        description="Use image to replace the default status icon."
        :image="illustration"
        image-alt="Empty state illustration"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Without icon</h3>
      <UResult
        status="success"
        title="Text only"
        description="Set show-icon to false to hide the status icon."
        :show-icon="false"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Danger action</h3>
      <UResult
        status="error"
        title="Delete failed"
        description="Check your permissions and try again."
        action-text="Retry"
        action-variant="danger"
      />
    </section>
  </div>
</template>

<style scoped>
.result-visuals {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

@media (width <= 900px) {
  .result-visuals {
    grid-template-columns: 1fr;
  }
}
</style>
```

## API

### Props

| Prop             | Type                  | Default   | Description                                                                        |
| ---------------- | --------------------- | --------- | ---------------------------------------------------------------------------------- |
| `status?`        | `ResultStatus`        | `'empty'` | Status; controls the default visual and accessibility semantics.                   |
| `title?`         | `string`              | `''`      | Title.                                                                             |
| `description?`   | `string`              | `''`      | Description.                                                                       |
| `size?`          | `ResultSize`          | `'md'`    | Size.                                                                              |
| `image?`         | `string`              | `''`      | Custom image URL; falls back to the status icon when loading fails.                |
| `imageAlt?`      | `string`              | `''`      | Alternative text for the custom image.                                             |
| `showIcon?`      | `boolean`             | `true`    | Whether to show the status icon; the loading indicator always renders for loading. |
| `actionText?`    | `string`              | `''`      | Action label; empty hides the automatic button.                                    |
| `actionVariant?` | `ResultActionVariant` | `—`       | Action visual variant; derived from the status by default.                         |

### Events

| Event    | Payload | Description                                          |
| -------- | ------- | ---------------------------------------------------- |
| `action` | `[]`    | Emitted when the automatic action button is clicked. |

### Slots

| Slot      | Payload | Description                                                             |
| --------- | ------- | ----------------------------------------------------------------------- |
| `icon`    | —       | Custom status visual; takes precedence over image and the default icon. |
| `default` | —       | Extra content between the description and the action.                   |
| `action`  | —       | Custom action area; takes precedence over the automatic button.         |

### Type definitions

#### `ResultStatus`

Result status.

```ts
'empty' | 'info' | 'warning' | 'error' | 'success' | 'loading';
```

#### `ResultSize`

Result size.

```ts
'sm' | 'md' | 'lg';
```

#### `ResultActionVariant`

Action visual variant.

```ts
'primary' | 'secondary' | 'danger';
```
