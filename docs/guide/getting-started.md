# Getting started

## Install

```bash
pnpm add @uilo/kit
```

Or install only the components you use:

```bash
pnpm add @uilo/kit-badge @uilo/kit-button
```

## Use a component

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UCard } from '@uilo/kit-card';
</script>

<template>
  <UCard>
    <UButton variant="primary">Install app</UButton>
  </UCard>
</template>
```

## Configuration

Set locale, density, and the overlay mount point once at the app entry:

```ts
import { UiloConfigProvider, enUS } from '@uilo/kit-config';
import { createApp } from 'vue';

createApp(App)
  .use(UiloConfigProvider, { config: { locale: enUS, localeName: 'en-US', size: 'md' } })
  .mount('#app');
```

## Theme

```ts
import { setTheme } from '@uilo/kit-tokens';

setTheme('system', { persistKey: 'uilo-theme' });
```

See [Themes](/guide/theme) for brand and scoped overrides.

## Types

Component packages ship type declarations, so props, events, and slots are typed under `vue-tsc`.

## Next

- [Installation](/guide/installation)
- [Integrations](/guide/integrations)
- [Design tokens](/guide/tokens)
- [Components](/components/)
- [Playground](/playground)
