Uilo base styles: loads design tokens and initializes Uilo components by default, with optional site-wide initialization.

## Usage

Import once in your application entry:

```ts
import '@uilo/kit-style/style.css';
```

No manual import is needed when using Uilo components: the shared build config injects this stylesheet as an external dependency into every component entry.

The default scope matches only Uilo elements with the `u-` prefix. It does not change the host site's `body` typography, global reset, or scrollbars, avoiding accidental coupling with business styles.

## Global initialization

Opt in through `@uilo/kit-config` when Uilo should own the site-wide base styles:

```vue
<script setup lang="ts">
import { UiloConfigProvider } from '@uilo/kit-config';
</script>

<template>
  <UiloConfigProvider :config="{ style: 'global' }">
    <App />
  </UiloConfigProvider>
</template>
```

Setting `data-uilo-style="global"` on the root element has the same effect.

## API

The style scope is implemented and exported by this package; `@uilo/kit-config` calls the same implementation instead of duplicating it:

```ts
import { DEFAULT_UILO_STYLE_MODE, getStyleMode, setStyleMode } from '@uilo/kit-style';

const restore = setStyleMode('global');
getStyleMode(); // 'global'
restore(); // restores the previous value
```

- `DEFAULT_UILO_STYLE_MODE`: `scoped` by default.
- `getStyleMode(root?)`: reads the scope from the root element, falling back to the default.
- `setStyleMode(mode, { root? })`: writes the scope and returns a restore function.

Opt into thin scrollbars only on the containers that need them:

```html
<div data-uilo-scrollbar="thin">...</div>
```

Only native `scrollbar-width` / `scrollbar-color` are set. No `::-webkit-scrollbar` is written, so the system overlay scrollbar is never forced into a space-taking scrollbar and the scroll container content width stays unchanged. It only applies to fine-pointer devices (desktop); touch devices keep the system overlay scrollbar.

## Contents

- Theme variables from `@uilo/kit-tokens`
- Default scope: `box-sizing` and form-control font inheritance inside `u-` components only; focus outline is disabled by default
- Global mode: `html` / `body` reset, links and media elements
- Scrollbars: native browser behavior by default; thin native scrollbars only with explicit `data-uilo-scrollbar="thin"`

Business styles and component selectors do not belong in this package.
