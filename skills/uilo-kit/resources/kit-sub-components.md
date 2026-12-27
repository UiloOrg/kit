---
name: uilo-kit-kit-sub-components
description: "Shared implementation for composite-component pass-through: merges \"inner sub-component config\" with the component's own props/events under fixed precedence."
---
# @uilo/kit-sub-components Sub-components pass-through

- Package: `@uilo/kit-sub-components`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/kit-sub-components
- Category: Commons

Shared implementation for composite-component pass-through: merges "inner sub-component config" with the component's own props/events under fixed precedence.

## Install

```bash
pnpm add @uilo/kit-sub-components
```

## Usage

```ts
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';

const merged = mergeSubProps(props.subComponents?.link?.props, {
  href,
  target,
  rel,
  variant,
  underline,
  disabled,
});

const events = mergeSubEvents(props.subComponents?.link?.events, {
  click: (event: MouseEvent) => void navigate(event),
});
```

## Semantics

| Function         | Rule                                                                    |
| ---------------- | ----------------------------------------------------------------------- |
| `mergeSubProps`  | Inner config first, component's own value wins; inner config fills gaps |
| `mergeSubEvents` | Inner handler runs first, caller handler second; both run, append only  |

- Precedence: inner component defaults → `subComponents.<key>.props` → component's own value. Attributes the component controls must be set explicitly on the own side; no separate protected-key list is needed.
- Per-component descriptions (inner component name, pass-through props/events/slots) belong to `meta.ts` / TSDoc, not to a standalone manifest file.

## Types

`EventHandlers<E>` maps a `defineEmits` declaration to a typed handler map for `subComponents.*.events`.

## API

### Functions

#### `mergeSubEvents`

```ts
mergeSubEvents<H extends Record<string, (...args: never[]) => void>>(subEvents: Partial<H> | undefined, ownEvents: Partial<H>): Partial<H>
```

| Parameter   | Type                      | Default | Description |
| ----------- | ------------------------- | ------- | ----------- |
| `subEvents` | `Partial<H> \| undefined` | —       | —           |
| `ownEvents` | `Partial<H>`              | —       | —           |

**Returns**: `Partial<H>`

#### `mergeSubProps`

```ts
mergeSubProps<T extends object>(subProps: Partial<T> | undefined, ownProps: T): T
```

| Parameter  | Type                      | Default | Description |
| ---------- | ------------------------- | ------- | ----------- |
| `subProps` | `Partial<T> \| undefined` | —       | —           |
| `ownProps` | `T`                       | —       | —           |

**Returns**: `T`

### Type definitions

#### `EventHandlers`

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```
