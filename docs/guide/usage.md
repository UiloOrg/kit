# Imports and styles

<PackageDocLink
  title="Base styles and manual imports"
  href="/components/kit-style"
  description="Global reset, base typography, and manual imports for non-standard builds live in the component docs."
/>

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

Each package entry keeps runtime dependencies external and automatically injects `@uilo/kit-style/style.css`; importing a component loads tokens, the global reset, and component styles without a separate CSS import. Manual CSS for non-standard build setups is documented in the [component docs](/components/kit-style).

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

See [Themes](/guide/theme) and @uilo/kit-tokens.

## Playground

Every example on a component page can be edited in the [playground](/playground). It is for demos, not a replacement for a production build.

<script setup>
import PackageDocLink from '../.vitepress/components/PackageDocLink.vue';
</script>
