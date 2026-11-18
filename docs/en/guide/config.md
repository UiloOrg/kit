# Configuration

`@uilo/kit-config` provides component density defaults, built-in locale messages, and the overlay container.

## Register

```ts
import { UiloConfigProvider, enUS } from '@uilo/kit-config';
import { createApp } from 'vue';

createApp(App)
  .use(UiloConfigProvider, {
    config: {
      locale: enUS,
      localeName: 'en-US',
      size: 'md',
    },
  })
  .mount('#app');
```

Without a provider the defaults apply: Chinese, `md`, `zIndex` 2000.

## Options

| Field              | Description                                               | Default |
| ------------------ | --------------------------------------------------------- | ------- |
| `locale`           | Built-in component messages                               | `zhCN`  |
| `localeName`       | Language tag for `<html lang>` and app logic              | `zh-CN` |
| `size`             | Default density                                           | `md`    |
| `zIndex`           | Overlay z-index base                                      | `2000`  |
| `classPrefix`      | CSS class prefix                                          | `u`     |
| `theme`            | `light` / `dark` / `system`                               | `light` |
| `overlayContainer` | Overlay mount target; element, selector, or `null` (auto) | `null`  |

## Locale packages

`zhCN` is the single source; `enUS` mirrors its keys. Switching the language tag alone picks the built-in package:

```ts
.use(UiloConfigProvider, { config: { localeName: 'en-US' } })
```

Pass a full package to override copy:

```ts
import { enUS } from '@uilo/kit-config';

const custom = {
  ...zhCN,
  common: { ...enUS.common, close: 'Dismiss' },
};
```

Built-in copy covers `common` (close / clear / empty), `pagination` (previous / next), and `tree` (expand / collapse). Use [@uilo/kit-i18n](/en/guide/i18n) for application copy.

## Reading config

```ts
import { useUiloConfig, useUiloLocale, useComponentSize } from '@uilo/kit-config';

const config = useUiloConfig();
const { locale, localeName } = useUiloLocale();
const size = useComponentSize(props, ['sm', 'md', 'lg']);
```

- `useUiloConfig()`: the merged config.
- `useUiloLocale()`: locale messages and language tag; access as objects: `locale.common.close`.
- `useComponentSize()`: explicit props first, then global `size`, clamped to supported values.

## Overlay container

`overlayContainer` is used by Dialog, Drawer, Toast, Tooltip, and other overlays. The overlay root is managed automatically by default; you do not need to append it to `body`.

## Nesting

Nested providers merge layer by layer: an inner provider that only sets `size` inherits everything else. When `localeName` changes without an explicit `locale`, the built-in package is selected automatically.
