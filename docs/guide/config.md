# Configuration

`@uilo/kit-config` provides application config instances, provider scopes, component density defaults, built-in locale messages, and the overlay container.

<PackageDocLink
  title="Full options and API"
  href="/components/kit-config"
  description="Config fields, locale package structure, createUiloConfig, and useUiloConfig are documented there."
/>

## Create and install

```ts
import { createUiloConfig, enUS } from '@uilo/kit-config';
import { createApp } from 'vue';

const config = createUiloConfig(
  { locale: enUS, localeName: 'en-US', size: 'md' },
  { persistThemeKey: 'uilo-theme' },
);

createApp(App).use(config).mount('#app');
```

Without an installed instance the defaults apply: Chinese and `md`.

## Runtime changes

```ts
config.set({ theme: 'dark' });
config.set({ size: 'sm' });
config.set({ tokens: { 'radius-md': '8px' } });
config.reset();
```

`config.set` updates the current scope. `config.reset` clears that scope and restores the parent or default values.

## Scopes

`UiloConfigProvider` creates a child scope. Nested providers merge layer by layer: an inner provider that only sets `size` inherits everything else. Unmounting a provider restores its parent automatically.

```vue
<UiloConfigProvider :config="{ size: 'sm' }">
  <App />
</UiloConfigProvider>
```

`useUiloConfig()` returns the nearest instance. Read `config.value` and call `config.set` / `config.reset` from components.

## Overlay container

`overlayContainer` is used by Dialog, Drawer, Toast, Tooltip, and other overlays. The overlay root is managed automatically by default; you do not need to append it to `body`.

```ts
config.set({ overlayContainer: '#app' });
```

## Locale packages

Built-in component copy uses the `@uilo/kit-config` locale package (`zhCN` is the single source); application copy uses `@uilo/kit-i18n`. See the component docs above for overrides and defaults, and [Internationalization](/guide/i18n) for the cross-package flow.

<script setup>
import PackageDocLink from '../.vitepress/components/PackageDocLink.vue';
</script>
