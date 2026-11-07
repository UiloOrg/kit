# @uilo/kit-config

Uilo 前端全局配置：组件默认值与默认语言。

## 使用

```ts
import { UiloConfigProvider, useUiloConfig, useUiloLocale } from '@uilo/kit-config';
import { createApp } from 'vue';

createApp(App)
  .use(UiloConfigProvider, {
    config: {
      locale: 'zh-CN',
      size: 'md',
      messages: { 'zh-CN': { 'button.submit': '提交' } },
    },
  })
  .mount('#app');
```

- `useUiloConfig()`：读取合并后的全局配置；未包裹 Provider 时返回默认值。
- `useUiloLocale()`：读取当前语言与 `t(key)`，缺失时回退 `fallbackLocale`，再缺失返回 key。
- 组件默认值取 `config.size`，props 显式传值时优先。

## 默认值

| 字段             | 默认    |
| ---------------- | ------- |
| `locale`         | `zh-CN` |
| `fallbackLocale` | `en-US` |
| `size`           | `md`    |
| `zIndex`         | `2000`  |
| `classPrefix`    | `u`     |
| `theme`          | `light` |
| `messages`       | `{}`    |
