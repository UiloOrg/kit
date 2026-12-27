---
name: uilo-kit-kit-script
description: "Inject external scripts at runtime: deduplicates by URL, supports timeouts, `data-*` attributes and SRI."
---
# @uilo/kit-script Script loader

- Package: `@uilo/kit-script`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/kit-script
- Category: Functions

Inject external scripts at runtime: deduplicates by URL, supports timeouts, `data-*` attributes and SRI.

## Install

```bash
pnpm add @uilo/kit-script
```

## Usage

```ts
import { loadScript } from '@uilo/kit-script';

await loadScript('https://cdn.example.com/sdk.js', {
  timeout: 15000,
  attributes: { 'data-purpose': 'sdk' },
});
```

- Concurrent calls for the same URL share one Promise; successful loads stay cached.
- Failures and timeouts clear the cache so a retry is possible; timeouts remove the script element.
- `on*` event handler attributes are rejected to avoid script-attribute execution risks.
- Only handles injection; business readiness checks belong to the caller.

## API

### Functions

#### `loadScript`

```ts
loadScript(src: string, options?: LoadScriptOptions): Promise<void>
```

| Parameter  | Type                | Default | Description |
| ---------- | ------------------- | ------- | ----------- |
| `src`      | `string`            | —       | —           |
| `options?` | `LoadScriptOptions` | `{}`    | —           |

**Returns**: `Promise<void>`

#### `clearScriptCache`

```ts
clearScriptCache(): void
```

**Returns**: `void`

### Type definitions

#### `LoadScriptOptions`

| Field          | Type                               | Default | Description |
| -------------- | ---------------------------------- | ------- | ----------- |
| `timeout?`     | `number`                           | `—`     | —           |
| `attributes?`  | `Record<string, string>`           | `—`     | —           |
| `type?`        | `string`                           | `—`     | —           |
| `crossOrigin?` | `'anonymous' \| 'use-credentials'` | `—`     | —           |
| `integrity?`   | `string`                           | `—`     | —           |
