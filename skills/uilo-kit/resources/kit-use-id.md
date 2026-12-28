---
name: uilo-kit-kit-use-id
description: "Generates stable, readable ids for `label` / `aria-*` associations."
---
# @uilo/kit-use-id Unique ID

- Package: `@uilo/kit-use-id`
- Since: 1.0.1
- Docs: https://uiloorg.github.io/kit/components/kit-use-id
- Category: Hooks

Generates stable, readable ids for `label` / `aria-*` associations.

## Install

```bash
pnpm add @uilo/kit-use-id
```

## Usage

```ts
import { useId } from '@uilo/kit-use-id';

const id = useId(); // uilo-1
const fieldId = useId('field'); // field-2
```

- Stable within a component instance; does not change on re-render.
- Default prefix is `uilo`; a custom prefix can be passed.
- Requires Vue 3.5+; no extra runtime dependency.

## API

### Functions

#### `useId`

```ts
useId(prefix?: string): string
```

| Parameter | Type     | Default  | Description |
| --------- | -------- | -------- | ----------- |
| `prefix?` | `string` | `'uilo'` | —           |

**Returns**: `string`
