---
name: uilo-kit-pagination
description: "Page navigation with layout composition, total count, page size selector, pager count, jump-to-page, plain/text/filled/outlined variants, circular buttons, simple mode and hide-on-single-page."
---
# UPagination Pagination

- Package: `@uilo/kit-pagination`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/pagination
- Category: Navigation

Page navigation with layout composition, total count, page size selector, pager count, jump-to-page, plain/text/filled/outlined variants, circular buttons, simple mode and hide-on-single-page.

## Install

```bash
pnpm add @uilo/kit-pagination
```

## Usage

```ts
import { UPagination } from '@uilo/kit-pagination';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(4);
</script>

<template>
  <UPagination
    v-model="page"
    :total="120"
    :page-size="10"
    label="Pagination"
    prev-label="Previous"
    next-label="Next"
  />
</template>
```

### Pager count

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(10);
</script>

<template>
  <UPagination v-model="page" :page-count="50" :pager-count="11" />
</template>
```

### Visual variants

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const text = ref(3);
const plain = ref(3);
const background = ref(3);
const outline = ref(3);
</script>

<template>
  <div class="variants">
    <div class="variants__row">
      <span class="variants__label">Text</span>
      <UPagination v-model="text" :total="80" variant="text" />
    </div>
    <div class="variants__row">
      <span class="variants__label">Plain</span>
      <UPagination v-model="plain" :total="80" variant="plain" />
    </div>
    <div class="variants__row">
      <span class="variants__label">Filled</span>
      <UPagination v-model="background" :total="80" variant="background" />
    </div>
    <div class="variants__row">
      <span class="variants__label">Outline</span>
      <UPagination v-model="outline" :total="80" variant="outline" />
    </div>
  </div>
</template>

<style scoped>
.variants {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.variants__row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
}

.variants__label {
  width: var(--uilo-size-48);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Button shapes

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const rounded = ref(3);
const circle = ref(3);
</script>

<template>
  <div class="shapes">
    <div class="shapes__row">
      <span class="shapes__label">Rounded</span>
      <UPagination v-model="rounded" :total="80" shape="rounded" />
    </div>
    <div class="shapes__row">
      <span class="shapes__label">Circle</span>
      <UPagination v-model="circle" :total="80" shape="circle" variant="background" />
    </div>
  </div>
</template>

<style scoped>
.shapes {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.shapes__row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
}

.shapes__label {
  width: calc(52 * var(--uilo-unit));
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Small size

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(3);
</script>

<template>
  <div class="small">
    <UPagination v-model="page" :total="50" size="sm" />
    <UPagination v-model="page" :total="50" size="sm" variant="background" />
  </div>
</template>

<style scoped>
.small {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--uilo-space-3);
}
</style>
```

### Simple mode

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(4);
</script>

<template>
  <div class="simple">
    <UPagination v-model="page" :total="120" simple />
    <p class="simple__hint">Simple mode only shows prev, page summary and next.</p>
  </div>
</template>

<style scoped>
.simple {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.simple__hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Jump to page

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(5);
</script>

<template>
  <UPagination v-model="page" :total="200" :page-size="10" layout="prev, pager, next, jumper" />
</template>
```

### Right aligned jumper

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(3);
</script>

<template>
  <UPagination v-model="page" :total="200" size="sm" layout="prev, pager, next, ->, jumper" />
</template>
```

### Full layout

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(3);
const pageSize = ref(20);
</script>

<template>
  <UPagination
    v-model="page"
    v-model:page-size="pageSize"
    :total="400"
    :page-sizes="[10, 20, 50]"
    size="sm"
    layout="total, sizes, prev, pager, next"
  />
</template>
```

### Hide on single page

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(1);
</script>

<template>
  <div class="single">
    <p class="single__hint">Pagination hides automatically when data fits one page.</p>
    <UPagination v-model="page" :total="8" :page-size="10" hide-on-single-page />
  </div>
</template>

<style scoped>
.single {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.single__hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### Props

| Prop                | Type                           | Default               | Description                                                                                        |
| ------------------- | ------------------------------ | --------------------- | -------------------------------------------------------------------------------------------------- |
| `total?`            | `number`                       | `0`                   | Total number of items; use either this or pageCount.                                               |
| `pageCount?`        | `number`                       | `—`                   | Total page count, takes precedence over total.                                                     |
| `pageSize?`         | `number`                       | `10`                  | Items per page.                                                                                    |
| `modelValue?`       | `number`                       | `—`                   | Current page, starting at 1.                                                                       |
| `pagerCount?`       | `number`                       | `7`                   | Maximum number of page buttons before collapsing with ellipsis.                                    |
| `siblingCount?`     | `number`                       | `—`                   | Page buttons on each side of the current page; overrides pagerCount.                               |
| `layout?`           | `string`                       | `'prev, pager, next'` | Comma separated layout: total, sizes, prev, pager, next, jumper, slot; items after -> align right. |
| `pageSizes?`        | `number[]`                     | `[10, 20, 50]`        | Selectable page sizes.                                                                             |
| `size?`             | `PaginationSize`               | `'md'`                | Size; falls back to the global config, then md.                                                    |
| `variant?`          | `PaginationVariant`            | `'plain'`             | Visual variant: plain, text-only, filled background or outlined.                                   |
| `shape?`            | `PaginationShape`              | `'rounded'`           | Button shape: rounded or circular.                                                                 |
| `simple?`           | `boolean`                      | `false`               | Simple mode: only prev, page summary and next.                                                     |
| `disabled?`         | `boolean`                      | `false`               | Whether pagination is disabled.                                                                    |
| `align?`            | `'start' \| 'center' \| 'end'` | `'start'`             | Overall alignment.                                                                                 |
| `hideOnSinglePage?` | `boolean`                      | `false`               | Whether to hide pagination when there is only one page.                                            |
| `prevText?`         | `string`                       | `''`                  | Text shown on the previous button instead of the default icon.                                     |
| `nextText?`         | `string`                       | `''`                  | Text shown on the next button instead of the default icon.                                         |
| `label?`            | `string`                       | `''`                  | Accessible name for the navigation landmark.                                                       |
| `prevLabel?`        | `string`                       | `''`                  | Accessible name for the previous button.                                                           |
| `nextLabel?`        | `string`                       | `''`                  | Accessible name for the next button.                                                               |

### Events

| Event               | Payload              | Description                         |
| ------------------- | -------------------- | ----------------------------------- |
| `update:modelValue` | `[page: number]`     | Emitted when the page changes.      |
| `change`            | `[page: number]`     | Emitted when the page changes.      |
| `currentChange`     | `[page: number]`     | Page change (Element-style alias).  |
| `update:pageSize`   | `[pageSize: number]` | Emitted when the page size changes. |
| `sizeChange`        | `[pageSize: number]` | Emitted when the page size changes. |

### Slots

| Slot      | Payload | Description                                      |
| --------- | ------- | ------------------------------------------------ |
| `prev`    | —       | Previous button content.                         |
| `next`    | —       | Next button content.                             |
| `default` | —       | Custom content, shown when layout contains slot. |

### Type definitions

#### `PaginationSize`

Pagination size.

```ts
'sm' | 'md';
```

#### `PaginationVariant`

Pagination visual variant.

```ts
'plain' | 'text' | 'background' | 'outline';
```

#### `PaginationShape`

Pagination button shape.

```ts
'rounded' | 'circle';
```
