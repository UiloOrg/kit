# 全局配置

`@uilo/kit-config` 提供组件默认密度、内置文案语言包与浮层挂载点。

## 注册

```ts
import { UiloConfigProvider, zhCN } from '@uilo/kit-config';
import { createApp } from 'vue';

createApp(App)
  .use(UiloConfigProvider, {
    config: {
      locale: zhCN,
      localeName: 'zh-CN',
      size: 'md',
    },
  })
  .mount('#app');
```

未包裹 Provider 时使用默认配置：中文、`md`、`zIndex` 2000。

## 配置项

| 字段               | 说明                                              | 默认    |
| ------------------ | ------------------------------------------------- | ------- |
| `locale`           | 组件内置文案语言包                                | `zhCN`  |
| `localeName`       | 语言标识，用于 `<html lang>` 等场景               | `zh-CN` |
| `size`             | 组件默认密度                                      | `md`    |
| `zIndex`           | 浮层层级基线                                      | `2000`  |
| `classPrefix`      | CSS 类名前缀                                      | `u`     |
| `theme`            | `light` / `dark` / `system`                       | `light` |
| `overlayContainer` | 全局浮层挂载点，元素、选择器或 `null`（自动管理） | `null`  |

## 语言包

`zhCN` 是唯一源，`enUS` 与其键一一对应。只切换语言标识时自动使用内置语言包：

```ts
.use(UiloConfigProvider, { config: { localeName: 'en-US' } })
```

需要自定义文案时传完整语言包：

```ts
import { zhCN } from '@uilo/kit-config';

const custom = {
  ...zhCN,
  common: { ...zhCN.common, close: '知道了' },
};
```

组件内置文案覆盖 `common`（关闭/清除/空数据）、`pagination`（上一页/下一页）与 `tree`（展开/收起）。应用自身文案请使用 [@uilo/kit-i18n](/zh-CN/guide/i18n)。

## 读取配置

```ts
import { useUiloConfig, useUiloLocale, useComponentSize } from '@uilo/kit-config';

const config = useUiloConfig();
const { locale, localeName } = useUiloLocale();
const size = useComponentSize(props, ['sm', 'md', 'lg']);
```

- `useUiloConfig()`：合并后的完整配置。
- `useUiloLocale()`：语言包对象与语言标识，按对象访问：`locale.common.close`。
- `useComponentSize()`：props 优先，其次全局 `size`，并收敛到组件支持的集合。

## 浮层挂载点

`overlayContainer` 会传给 Dialog、Drawer、Toast、Tooltip 等浮层。默认自动维护 overlay 根节点，无需手动挂载到 `body`。

## 嵌套与覆盖

嵌套 Provider 逐层覆盖：内层只改 `size` 时，其余字段继承外层；`localeName` 变化且未显式传 `locale` 时自动切换内置语言包。
