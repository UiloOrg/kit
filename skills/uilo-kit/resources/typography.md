---
name: uilo-kit-typography
description: "Consistent sizes, line heights, tones, and truncation for headings, body text, captions, and code."
---
# UTypography Typography

- Package: `@uilo/kit-typography`
- Since: 0.2.0
- Docs: https://uiloorg.github.io/kit/components/typography
- Category: Basic

Consistent sizes, line heights, tones, and truncation for headings, body text, captions, and code.

## Install

```bash
pnpm add @uilo/kit-typography
```

## Usage

```ts
import { UTypography } from '@uilo/kit-typography';
```

## Examples

### Type scale

```vue
<script setup lang="ts">
import { UTypography } from '@uilo/kit-typography';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Heading scale</h3>
      <UTypography variant="display" as="h1"
        >Build a quiet, trustworthy desktop experience</UTypography
      >
      <UTypography variant="h1" as="h2">Page title</UTypography>
      <UTypography variant="h2" as="h3">Section title</UTypography>
      <UTypography variant="h3" as="h4">Subsection title</UTypography>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Body and code</h3>
      <UTypography>
        Body text uses a 13px size and 1.5 line height for compact desktop reading. Keep long lines
        between 60 and 80 characters.
      </UTypography>
      <UTypography variant="caption">Captions use a smaller size and a secondary tone.</UTypography>
      <UTypography variant="code">pnpm add @uilo/kit-typography</UTypography>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### Tone, weight, and truncation

```vue
<script setup lang="ts">
import { UTypography } from '@uilo/kit-typography';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Tone</h3>
      <UTypography tone="primary">Primary text</UTypography>
      <UTypography tone="secondary">Secondary text</UTypography>
      <UTypography tone="muted">Muted text</UTypography>
      <UTypography tone="brand">Brand emphasis</UTypography>
      <UTypography tone="success">Success state</UTypography>
      <UTypography tone="warning">Warning state</UTypography>
      <UTypography tone="danger">Danger state</UTypography>
      <div class="inverse">
        <UTypography tone="inverse">Inverse text</UTypography>
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Weight and semantic tags</h3>
      <UTypography weight="regular">Regular weight</UTypography>
      <UTypography weight="medium">Medium weight</UTypography>
      <UTypography weight="semibold">Semibold weight</UTypography>
      <UTypography as="strong">strong semantic emphasis</UTypography>
      <UTypography as="em">em semantic emphasis</UTypography>
      <UTypography as="small">small semantic text</UTypography>
      <UTypography as="blockquote">blockquote citation</UTypography>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Truncation and alignment</h3>
      <UTypography truncate>
        Single-line truncation: this text is long enough to show an ellipsis instead of wrapping
        when it exceeds the container width.
      </UTypography>
      <UTypography :clamp="2">
        Multi-line truncation: this text stops after two lines and adds an ellipsis. It suits card
        summaries and list descriptions that need a fixed height.
      </UTypography>
      <UTypography align="center">Centered</UTypography>
      <UTypography align="end">End aligned</UTypography>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.inverse {
  padding: var(--uilo-space-2);
  background: var(--uilo-color-neutral-900);
  border-radius: var(--uilo-radius-sm);
}
</style>
```

## API

### Props

| Prop        | Type                | Default     | Description                                           |
| ----------- | ------------------- | ----------- | ----------------------------------------------------- |
| `as?`       | `TypographyTag`     | `'p'`       | Semantic tag to render.                               |
| `variant?`  | `TypographyVariant` | `'body'`    | Size and line-height variant.                         |
| `tone?`     | `TypographyTone`    | `'primary'` | Text tone.                                            |
| `weight?`   | `TypographyWeight`  | `—`         | Font weight; derived from the variant by default.     |
| `truncate?` | `boolean`           | `false`     | Truncate to a single line with an ellipsis.           |
| `clamp?`    | `number`            | `0`         | Maximum lines before truncating; 0 disables clamping. |
| `align?`    | `TypographyAlign`   | `'start'`   | Text alignment.                                       |

### Slots

| Slot      | Payload | Description   |
| --------- | ------- | ------------- |
| `default` | —       | Text content. |

### Type definitions

#### `TypographyTag`

Allowed semantic tag.

```ts
| 'p'
  | 'span'
  | 'div'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'strong'
  | 'em'
  | 'small'
  | 'code'
  | 'pre'
  | 'blockquote'
```

#### `TypographyVariant`

Typography variant.

```ts
'display' | 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'code';
```

#### `TypographyTone`

Text tone.

```ts
'primary' | 'secondary' | 'muted' | 'inverse' | 'brand' | 'success' | 'warning' | 'danger';
```

#### `TypographyWeight`

Font weight.

```ts
'regular' | 'medium' | 'semibold';
```

#### `TypographyAlign`

Text alignment.

```ts
'start' | 'center' | 'end';
```
