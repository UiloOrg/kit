# @uilo/kit-config

Global frontend configuration for Uilo: component defaults and the default locale.

## Usage

```ts
import { UiloConfigProvider, useUiloConfig, useUiloLocale } from '@uilo/kit-config';
import { createApp } from 'vue';

createApp(App)
  .use(UiloConfigProvider, {
    config: {
      locale: 'zh-CN',
      size: 'md',
      messages: { 'zh-CN': { 'button.submit': 'Submit' } },
    },
  })
  .mount('#app');
```

- `useUiloConfig()`: reads the merged global config; returns defaults without a provider.
- `useUiloLocale()`: reads the current locale and `t(key)`, falling back to `fallbackLocale`, then the key itself.
- Components read defaults from `config.size`; explicit props take precedence.

## Defaults

| Field            | Default |
| ---------------- | ------- |
| `locale`         | `zh-CN` |
| `fallbackLocale` | `en-US` |
| `size`           | `md`    |
| `zIndex`         | `2000`  |
| `classPrefix`    | `u`     |
| `theme`          | `light` |
| `messages`       | `{}`    |
