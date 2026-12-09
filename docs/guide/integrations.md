# Integrations

Uilo Kit is framework-agnostic Vue 3 code: ESM entries, package-scoped styles, and no build plugin required.

## Vite

Install packages and import components. Vite resolves ESM exports and the style entry automatically.

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
</script>

<template>
  <UButton variant="primary">Install</UButton>
</template>
```

## webpack and Rollup

The packages ship standard ESM. Ensure your resolver handles the `exports` field and that CSS from dependencies is not excluded.

## Nuxt

There is no official Nuxt module. Install a config instance from a client plugin so overlays and the locale package are available on the client:

```ts
// plugins/uilo.client.ts
import { createUiloConfig, zhCN } from '@uilo/kit-config';

export default defineNuxtPlugin((nuxtApp) => {
  const config = createUiloConfig({ locale: zhCN, localeName: 'zh-CN', size: 'md' });
  nuxtApp.vueApp.use(config);
});
```

Keep theme initialization in a head script to avoid a first-paint flash; see [Dark mode](/guide/dark-mode).

## Electron

The renderer is a secure context, so Web Crypto and `localStorage` are available. Component code is identical to the web build.

- Mount overlays to the app root; the default managed container is enough.
- Persist the theme preference in the renderer, not in the main process, unless you need to sync windows.
- Use the same locale package in every window.

## SSR

Three rules keep server rendering predictable:

1. Write `data-theme` before the app script runs.
2. Use the same `localeName` on the server and the client.
3. Do not read `document` or `window` at module scope; overlays mount after hydration.

```html
<script>
  const saved = localStorage.getItem('uilo-theme');
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme =
    saved === 'system' || !saved ? (dark ? 'dark' : 'light') : saved;
</script>
```

## Next

- [Installation](/guide/installation)
- [Styles and imports](/guide/usage)
- [Dark mode](/guide/dark-mode)
- [Auto import](/guide/auto-import)
