# Imports and styles

## Install

Single packages (recommended):

```bash
pnpm add @uilo/kit-badge @uilo/kit-button
```

Aggregate package:

```bash
pnpm add @uilo/kit
```

Single packages include only their component and dependencies; the aggregate package re-exports everything.

## Styles are injected automatically

Each package entry keeps runtime dependencies external and automatically injects `@uilo/kit-style/style.css`:

```ts
import { UBadge } from '@uilo/kit-badge';
```

The import above is enough; tokens, global reset, and component styles are loaded without a separate CSS import. Manual CSS is only needed for non-standard build setups:

```ts
import '@uilo/kit-style/style.css';
import '@uilo/kit-badge/style.css';
```

## Bundling

Packages ship ESM entries and separate style files, compatible with Vite, Rollup, webpack, and other modern bundlers. Unused components are not referenced by your entry; the exact tree-shaking result depends on the bundler.

## Overriding styles

Do not target internal component selectors. Adjust tokens instead:

```css
[data-brand='acme'] {
  --uilo-color-action-primary: oklch(0.55 0.21 262);
}
```

Or scope overrides to a container:

```css
.sidebar-accent {
  --uilo-color-action-primary: var(--uilo-color-blue-700);
}
```

See [Themes](/en/guide/theme) and @uilo/kit-tokens.

## Playground

Every example on a component page can be edited in the [playground](/en/playground). It is for demos, not a replacement for a production build.
