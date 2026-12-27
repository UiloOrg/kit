---
name: uilo-kit-kit-unit
description: "Converts incoming sizes for the current responsive plan: layout uses `calc(n * var(--uilo-unit))` (1px by default) and typography uses `calc(n * var(--uilo-font-unit))` (0.0625rem by default); touch mode never changes layout units."
---
# @uilo/kit-unit Responsive units

- Package: `@uilo/kit-unit`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/kit-unit
- Category: Functions

Converts incoming sizes for the current responsive plan: layout uses `calc(n * var(--uilo-unit))` (1px by default) and typography uses `calc(n * var(--uilo-font-unit))` (0.0625rem by default); touch mode never changes layout units.

## Install

```bash
pnpm add @uilo/kit-unit
```

## Examples

```vue
<script setup lang="ts">
import { px, toFontUnit } from '@uilo/kit-unit';

const style = {
  width: px(320),
  padding: px(16),
};

const layout = px(320);
const font = toFontUnit(14);
</script>

<template>
  <div class="unit-demo" :style="style">
    <p class="unit-demo__title">px(320) → {{ px(320) }}</p>
    <p class="unit-demo__row">Layout {{ layout }}</p>
    <p class="unit-demo__row">Font {{ font }}</p>
  </div>
</template>

<style scoped>
.unit-demo {
  box-sizing: border-box;
  max-width: 100%;
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
}

.unit-demo__title {
  margin: 0 0 var(--uilo-space-2);
  font-weight: var(--uilo-font-weight-semibold);
}

.unit-demo__row {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## Usage

```ts
import { px, toFontUnit } from '@uilo/kit-unit';

const style = { width: px(320), padding: px(16) };
const font = toFontUnit(14);
```

```html
<template>
  <div :style="{ width: px(320), padding: px(16) }">Content</div>
</template>
```

- `px(320)` returns `calc(320 * var(--uilo-unit))`; `--uilo-unit` stays 1px and never scales with the root font size or touch mode.
- `toFontUnit(14)` returns `calc(14 * var(--uilo-font-unit))`, following user font settings; component styles should prefer `--uilo-font-*` tokens.
- Passing `rootFontSize` makes `toFontUnit()` return `rem` for that root; `isMobileUnitMode()` is for behavior only, and `data-uilo-mobile="off"` disables it.
- Only use this for inline design sizes; component styles keep using `--uilo-*` tokens.
- ESLint `uilo/no-inline-px` rejects non-zero inline px in `.vue`; `0px`, token fallbacks, and component prop defaults are allowed.

## API

### Functions

#### `parsePx`

```ts
parsePx(value: DesignSize): number
```

| Parameter | Type         | Default | Description |
| --------- | ------------ | ------- | ----------- |
| `value`   | `DesignSize` | —       | —           |

**Returns**: `number`

#### `isMobileUnitMode`

```ts
isMobileUnitMode(): boolean
```

**Returns**: `boolean`

#### `toUnit`

```ts
toUnit(value: DesignSize): string
```

| Parameter | Type         | Default | Description |
| --------- | ------------ | ------- | ----------- |
| `value`   | `DesignSize` | —       | —           |

**Returns**: `string`

#### `px`

```ts
px(value: DesignSize): string
```

| Parameter | Type         | Default | Description |
| --------- | ------------ | ------- | ----------- |
| `value`   | `DesignSize` | —       | —           |

**Returns**: `string`

#### `toFontUnit`

```ts
toFontUnit(value: DesignSize, options?: FontUnitOptions): string
```

| Parameter  | Type              | Default | Description |
| ---------- | ----------------- | ------- | ----------- |
| `value`    | `DesignSize`      | —       | —           |
| `options?` | `FontUnitOptions` | `{}`    | —           |

**Returns**: `string`

### Type definitions

#### `DesignSize`

```ts
number | `${number}px`;
```

#### `FontUnitOptions`

| Field           | Type     | Default | Description |
| --------------- | -------- | ------- | ----------- |
| `rootFontSize?` | `number` | `—`     | —           |
| `precision?`    | `number` | `—`     | —           |

#### `UnitOptions`

| Field     | Type      | Default | Description |
| --------- | --------- | ------- | ----------- |
| `mobile?` | `boolean` | `—`     | —           |
