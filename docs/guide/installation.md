# Installation

Uilo Kit ships as independent packages. Install only the components you use, or use the aggregate package for a single import surface.

## Requirements

| Requirement | Version                   |
| ----------- | ------------------------- |
| Vue         | 3.5+                      |
| TypeScript  | 5.7+ (optional)           |
| Node        | 20+ (build tooling)       |
| Browser     | Current Chromium / WebKit |

SSR and Electron renderers are supported. Overlays mount to a managed container on the client.

## Install a single package

```bash
pnpm add @uilo/kit-badge @uilo/kit-button
```

Each package includes its component, types, and style entry. Importing the package is enough; styles are injected by the package entry.

## Install the aggregate package

```bash
pnpm add @uilo/kit
```

```ts
import { UBadge, UButton, UCard } from '@uilo/kit';
```

The aggregate package re-exports components, hooks, functions, and foundations. Use it when you want one dependency; use single packages for the smallest install surface.

## Using an AI coding agent

After installing `@uilo/kit`, sync the component-library skill into your agent directories:

```bash
npx skills sync -y --include @uilo/kit#uilo-kit
```

See [AI agent skill](/guide/agent-skill) for language choice, fallbacks and verification.

## Package layout

| Group       | Examples                                                  |
| ----------- | --------------------------------------------------------- |
| Components  | `@uilo/kit-button`, `@uilo/kit-input`, `@uilo/kit-table`  |
| Composables | `@uilo/kit-use-id`, `@uilo/kit-use-async-action`          |
| Functions   | `@uilo/kit-clipboard`, `@uilo/kit-env`                    |
| Foundations | `@uilo/kit-tokens`, `@uilo/kit-config`, `@uilo/kit-style` |

## Verify the install

```ts
import { UButton } from '@uilo/kit-button';
```

If your editor cannot resolve the component, check that the package version is aligned across `@uilo/kit-*` dependencies and that your bundler resolves ESM exports.

## Next

- [Quick start](/guide/getting-started)
- [Integrations](/guide/integrations)
- [Styles and imports](/guide/usage)
- [Components](/components/)
