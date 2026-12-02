# 全局配置

`@uilo/kit-config` 提供组件默认密度、内置文案语言包与浮层挂载点。

<PackageDocLink
  title="完整配置项与 API"
  href="/zh-CN/components/kit-config"
  description="字段默认值、语言包结构与 useUiloConfig 等以组件文档为准。"
/>

## 注册

```ts
import { UiloConfigProvider, zhCN } from '@uilo/kit-config';
import { createApp } from 'vue';

createApp(App)
  .use(UiloConfigProvider, {
    config: { locale: zhCN, localeName: 'zh-CN', size: 'md' },
  })
  .mount('#app');
```

未包裹 Provider 时使用默认配置：中文、`md`、`zIndex` 2000。

## 浮层挂载点

`overlayContainer` 会传给 Dialog、Drawer、Toast、Tooltip 等浮层。默认自动维护 overlay 根节点，无需手动挂载到 `body`。

## 嵌套与覆盖

嵌套 Provider 逐层覆盖：内层只改 `size` 时，其余字段继承外层；`localeName` 变化且未显式传 `locale` 时自动切换内置语言包。

## 语言包

组件内置文案只走 `@uilo/kit-config` 的语言包（`zhCN` 是唯一源），应用文案使用 `@uilo/kit-i18n`。覆盖方式与默认值见上方组件文档，跨包流程见[国际化](/zh-CN/guide/i18n)。

<script setup>
import PackageDocLink from '../../.vitepress/components/PackageDocLink.vue';
</script>
