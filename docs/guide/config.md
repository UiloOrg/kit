# Configuration

`@uilo/kit-config` provides component density defaults, built-in locale messages, and the overlay container.

<PackageDocLink
  title="Full options and API"
  href="/components/kit-config"
  description="Field defaults, locale package structure, and useUiloConfig are documented there."
/>

## Register

```ts
import { UiloConfigProvider, enUS } from '@uilo/kit-config';
import { createApp } from 'vue';

createApp(App)
  .use(UiloConfigProvider, {
    config: { locale: enUS, localeName: 'en-US', size: 'md' },
  })
  .mount('#app');
```

Without a provider the defaults apply: Chinese, `md`, `zIndex` 2000.

## Overlay container

`overlayContainer` is used by Dialog, Drawer, Toast, Tooltip, and other overlays. The overlay root is managed automatically by default; you do not need to append it to `body`.

## Nesting

Nested providers merge layer by layer: an inner provider that only sets `size` inherits everything else. When `localeName` changes without an explicit `locale`, the built-in package is selected automatically.

## Locale packages

Built-in component copy uses the `@uilo/kit-config` locale package (`zhCN` is the single source); application copy uses `@uilo/kit-i18n`. See the component docs above for overrides and defaults, and [Internationalization](/guide/i18n) for the cross-package flow.

<script setup>
import PackageDocLink from '../.vitepress/components/PackageDocLink.vue';
</script>
