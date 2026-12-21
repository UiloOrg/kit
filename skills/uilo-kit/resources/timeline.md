---
name: uilo-kit-timeline
description: "Show events in chronological order with left, right, alternate layouts, reverse order, semantic node colors, and custom nodes."
---
# UTimeline Timeline

- Package: `@uilo/kit-timeline`
- Since: 0.2.0
- Docs: https://uiloorg.github.io/kit/components/timeline
- Category: Data

Show events in chronological order with left, right, alternate layouts, reverse order, semantic node colors, and custom nodes.

## Install

```bash
pnpm add @uilo/kit-timeline
```

## Usage

```ts
import { UTimeline } from '@uilo/kit-timeline';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UTimeline, UTimelineItem } from '@uilo/kit-timeline';
</script>

<template>
  <UTimeline>
    <UTimelineItem title="App created" time="09:12" variant="success">
      Enter the app name and description to finish the initial setup.
    </UTimelineItem>
    <UTimelineItem title="Submitted for review" time="10:45" variant="info">
      Reviews usually finish within one business day.
    </UTimelineItem>
    <UTimelineItem title="Published" time="14:20">
      The release is live in all regions.
    </UTimelineItem>
  </UTimeline>
</template>
```

### Alternate, reverse, and custom nodes

```vue
<script setup lang="ts">
import { UTimeline, UTimelineItem } from '@uilo/kit-timeline';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Alternate layout</h3>
      <UTimeline mode="alternate">
        <UTimelineItem title="Requirement review" time="11-24" variant="success">
          Confirm scope and acceptance criteria.
        </UTimelineItem>
        <UTimelineItem title="Development complete" time="11-27" variant="info">
          Core flows and tests are ready.
        </UTimelineItem>
        <UTimelineItem title="Release" time="11-28" variant="warning">
          Roll out to 10% first, then all users.
        </UTimelineItem>
      </UTimeline>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Reverse and semantic colors</h3>
      <UTimeline reverse size="sm">
        <UTimelineItem title="Success" time="Day 1" variant="success">Success node</UTimelineItem>
        <UTimelineItem title="Warning" time="Day 2" variant="warning">Warning node</UTimelineItem>
        <UTimelineItem title="Danger" time="Day 3" variant="danger">Danger node</UTimelineItem>
        <UTimelineItem title="Default" time="Day 4">Default node</UTimelineItem>
      </UTimeline>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Right layout and custom node</h3>
      <UTimeline mode="right">
        <UTimelineItem title="Custom node" time="Just now">
          <template #dot>
            <span class="custom-dot" />
          </template>
          Replace the node with any visual.
        </UTimelineItem>
        <UTimelineItem title="Default node">Right layout places content on the left.</UTimelineItem>
      </UTimeline>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  flex: 1 1 var(--uilo-size-280);
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.custom-dot {
  width: var(--uilo-size-12);
  height: var(--uilo-size-12);
  background: var(--uilo-color-action-primary);
  border: var(--uilo-size-2) solid var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-full);
}
</style>
```

## API

### Props

| Prop       | Type              | Default     | Description          |
| ---------- | ----------------- | ----------- | -------------------- |
| `title?`   | `string`          | `—`         | Title.               |
| `time?`    | `string`          | `—`         | Time text.           |
| `variant?` | `TimelineVariant` | `'default'` | Node semantic color. |

### Slots

| Slot      | Payload | Description     |
| --------- | ------- | --------------- |
| `default` | —       | Timeline items. |
| `title`   | —       | Custom title.   |
| `time`    | —       | Custom time.    |
| `dot`     | —       | Custom node.    |

### Type definitions

#### `TimelineVariant`

Timeline node semantic.

```ts
'default' | 'success' | 'warning' | 'danger' | 'info';
```
