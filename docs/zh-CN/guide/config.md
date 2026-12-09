# 配置

`@uilo/kit-config` 提供应用配置实例、Provider 作用域、组件密度默认值、内置文案语言包与浮层挂载点。

<PackageDocLink
  title="完整选项与 API"
  href="/zh-CN/components/kit-config"
  description="配置字段、语言包结构、createUiloConfig 与 useUiloConfig 以组件文档为准。"
/>

## 创建并安装

```ts
import { createUiloConfig, enUS } from '@uilo/kit-config';
import { createApp } from 'vue';

const config = createUiloConfig(
  { locale: enUS, localeName: 'en-US', size: 'md' },
  { persistThemeKey: 'uilo-theme' },
);

createApp(App).use(config).mount('#app');
```

没有安装实例时使用默认值：中文与 `md`。

## 运行时修改

```ts
config.set({ theme: 'dark' });
config.set({ size: 'sm' });
config.set({ tokens: { 'radius-md': '8px' } });
config.reset();
```

`config.set` 修改当前作用域；`config.reset` 清空当前覆盖，回到父级或默认值。

## 作用域

`UiloConfigProvider` 创建子作用域。嵌套 Provider 逐层合并：内层只设置 `size` 时继承其他字段；Provider 卸载后自动恢复父级。

```vue
<UiloConfigProvider :config="{ size: 'sm' }">
  <App />
</UiloConfigProvider>
```

`useUiloConfig()` 返回最近的实例。组件内读取 `config.value`，通过 `config.set` / `config.reset` 修改。

## 浮层挂载点

`overlayContainer` 供 Dialog、Drawer、Toast、Tooltip 等浮层使用。默认自动管理浮层根节点，不需要手动挂到 `body`。

```ts
config.set({ overlayContainer: '#app' });
```

## 语言包

组件内置文案使用 `@uilo/kit-config` 的语言包（`zhCN` 是唯一源）；应用自身文案使用 `@uilo/kit-i18n`。覆盖方式与默认值见组件文档，跨包流程见[国际化](/zh-CN/guide/i18n)。

<script setup>
import PackageDocLink from '../../.vitepress/components/PackageDocLink.vue';
</script>
