---
name: uilo-kit-grid
description: "24-column responsive grid: rows control gutter, alignment and wrapping; columns control span, offset, push, pull, order and breakpoints."
---
# UGrid Grid

- Package: `@uilo/kit-grid`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/grid
- Category: Layout

24-column responsive grid: rows control gutter, alignment and wrapping; columns control span, offset, push, pull, order and breakpoints.

## Install

```bash
pnpm add @uilo/kit-grid
```

## Usage

```ts
import { UGrid } from '@uilo/kit-grid';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UGrid, UGridCol } from '@uilo/kit-grid';
</script>

<template>
  <UGrid :gutter="16">
    <UGridCol v-for="item in 4" :key="item" :span="6">
      <div class="grid-cell">span 6</div>
    </UGridCol>
  </UGrid>
</template>

<style scoped>
.grid-cell {
  padding: var(--uilo-space-3);
  color: var(--uilo-color-brand-700);
  text-align: center;
  background: var(--uilo-color-brand-100);
  border: var(--uilo-size-1) solid var(--uilo-color-brand-200);
  border-radius: var(--uilo-radius-md);
}
</style>
```

### Gutter, offset, order and responsive

```vue
<script setup lang="ts">
import { UGrid, UGridCol } from '@uilo/kit-grid';
</script>

<template>
  <div class="grid-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Gutter</h3>
      <UGrid :gutter="20">
        <UGridCol v-for="item in 4" :key="item" :span="6">
          <div class="grid-cell">span 6</div>
        </UGridCol>
      </UGrid>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Offset</h3>
      <UGrid :gutter="20">
        <UGridCol :span="6" :offset="6"><div class="grid-cell">offset 6</div></UGridCol>
        <UGridCol :span="6"><div class="grid-cell">span 6</div></UGridCol>
      </UGrid>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Alignment</h3>
      <UGrid :gutter="20" justify="center" align="middle" tag="section" class="align-demo">
        <UGridCol :span="4"><div class="grid-cell">span 4</div></UGridCol>
        <UGridCol :span="4"><div class="grid-cell grid-cell--tall">span 4</div></UGridCol>
        <UGridCol :span="4"><div class="grid-cell">span 4</div></UGridCol>
      </UGrid>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Responsive</h3>
      <UGrid :gutter="12">
        <UGridCol
          v-for="item in 4"
          :key="item"
          :xs="24"
          :sm="12"
          :md="{ span: 8, offset: 0 }"
          :lg="6"
          :xl="4"
        >
          <div class="grid-cell">Responsive column</div>
        </UGridCol>
      </UGrid>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Push and pull</h3>
      <UGrid :gutter="20">
        <UGridCol :span="12" :push="12"><div class="grid-cell">push 12</div></UGridCol>
        <UGridCol :span="12" :pull="12"><div class="grid-cell">pull 12</div></UGridCol>
      </UGrid>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Vertical gutter</h3>
      <UGrid :gutter="[16, 16]">
        <UGridCol v-for="item in 8" :key="item" :span="6">
          <div class="grid-cell">span 6</div>
        </UGridCol>
      </UGrid>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Column order</h3>
      <UGrid :gutter="12">
        <UGridCol :span="8" :order="3"><div class="grid-cell">order 3</div></UGridCol>
        <UGridCol :span="8" :order="1"><div class="grid-cell">order 1</div></UGridCol>
        <UGridCol :span="8" :order="2"><div class="grid-cell">order 2</div></UGridCol>
      </UGrid>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom tags</h3>
      <UGrid :gutter="20">
        <UGridCol :span="12" tag="article">
          <div class="grid-cell">article</div>
        </UGridCol>
        <UGridCol :span="12" tag="section">
          <div class="grid-cell">section</div>
        </UGridCol>
      </UGrid>
    </section>
  </div>
</template>

<style scoped>
.grid-features {
  display: grid;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.grid-cell {
  padding: var(--uilo-space-3);
  color: var(--uilo-color-brand-700);
  text-align: center;
  background: var(--uilo-color-brand-100);
  border: var(--uilo-size-1) solid var(--uilo-color-brand-200);
  border-radius: var(--uilo-radius-md);
}

.grid-cell--tall {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(64 * var(--uilo-unit));
}

.align-demo {
  min-height: var(--uilo-size-96);
}
</style>
```

## API

### UGrid

#### Props

| Prop       | Type                                               | Default   | Description                                              |
| ---------- | -------------------------------------------------- | --------- | -------------------------------------------------------- |
| `gutter?`  | `number \| [horizontal: number, vertical: number]` | `0`       | Gutter in pixels; an array means [horizontal, vertical]. |
| `justify?` | `GridJustify`                                      | `'start'` | Main-axis alignment.                                     |
| `align?`   | `GridAlign`                                        | `'top'`   | Cross-axis alignment.                                    |
| `wrap?`    | `boolean`                                          | `true`    | Whether columns wrap.                                    |
| `tag?`     | `string`                                           | `'div'`   | Root element tag.                                        |

#### Slots

| Slot      | Payload | Description                 |
| --------- | ------- | --------------------------- |
| `default` | —       | Grid row or column content. |

### UGridCol

#### Props

| Prop      | Type                  | Default | Description                    |
| --------- | --------------------- | ------- | ------------------------------ |
| `span?`   | `number`              | `24`    | Column span (0–24).            |
| `offset?` | `number`              | `0`     | Left offset in columns.        |
| `push?`   | `number`              | `0`     | Push right in columns.         |
| `pull?`   | `number`              | `0`     | Pull left in columns.          |
| `order?`  | `number`              | `0`     | Grid order.                    |
| `xs?`     | `GridResponsiveValue` | `—`     | Extra small screens (<768px).  |
| `sm?`     | `GridResponsiveValue` | `—`     | Small screens (≥768px).        |
| `md?`     | `GridResponsiveValue` | `—`     | Medium screens (≥992px).       |
| `lg?`     | `GridResponsiveValue` | `—`     | Large screens (≥1200px).       |
| `xl?`     | `GridResponsiveValue` | `—`     | Extra large screens (≥1920px). |
| `tag?`    | `string`              | `'div'` | Root element tag.              |

#### Slots

| Slot      | Payload | Description                 |
| --------- | ------- | --------------------------- |
| `default` | —       | Grid row or column content. |

### Type definitions

#### `GridJustify`

Main-axis alignment.

```ts
'start' | 'center' | 'end' | 'space-around' | 'space-between' | 'space-evenly';
```

#### `GridAlign`

Cross-axis alignment.

```ts
'top' | 'middle' | 'bottom';
```

#### `GridResponsiveValue`

Responsive value: a number is equivalent to setting only `span`.

```ts
number | GridResponsive;
```

#### `GridResponsive`

Responsive column config.

| Field     | Type     | Default | Description                             |
| --------- | -------- | ------- | --------------------------------------- |
| `span?`   | `number` | `—`     | Number of columns spanned.              |
| `offset?` | `number` | `—`     | Number of columns offset from the left. |
| `push?`   | `number` | `—`     | Number of columns pushed to the right.  |
| `pull?`   | `number` | `—`     | Number of columns pulled to the left.   |
| `order?`  | `number` | `—`     | Grid order.                             |
