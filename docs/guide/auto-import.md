# Auto import and tree shaking

Single packages are the smallest unit. Import only what a screen uses; the aggregate package is for convenience, not for smaller bundles.

## Manual import

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UTable } from '@uilo/kit-table';
</script>
```

The package entry injects its own styles. No global CSS import is required.

## Aggregate import

```ts
import { UButton, UTable } from '@uilo/kit';
```

Tree shaking depends on the bundler and on how components are referenced. Avoid registering the whole library globally; dynamic `component` lookups and manual `app.component()` loops keep unused code in the bundle.

## Auto import

`unplugin-vue-components` can resolve component names to single packages. This resolver is an example — keep an explicit map for exceptions:

```ts
// vite.config.ts
import Components from 'unplugin-vue-components/vite';
import { defineConfig } from 'vite';

const UiloResolver = (name: string) => {
  if (!/^U[A-Z]/.test(name)) return;
  const slug = name
    .replace(/^U/, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase();
  return { name, from: `@uilo/kit-${slug}` };
};

export default defineConfig({
  plugins: [Components({ resolvers: [UiloResolver] })],
});
```

Notes:

- The resolver assumes the component name maps to `@uilo/kit-<slug>`; add exceptions for packages that do not follow it.
- Provider and composables are usually imported explicitly.
- Run a production build after enabling auto import; a missed resolution only fails at runtime.

## Verify the bundle

- Build once with the imports a screen actually uses.
- Check that unused component packages are absent from the output.
- Keep all `@uilo/kit-*` versions aligned to avoid duplicate dependencies.

## Next

- [Installation](/guide/installation)
- [Styles and imports](/guide/usage)
- [Versioning and migration](/guide/versioning)
