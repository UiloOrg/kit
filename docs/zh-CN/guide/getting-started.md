# 快速开始

## 安装

```bash
pnpm add @uilo/kit
```

也可以只安装用到的组件，包名与组件目录一致：

```bash
pnpm add @uilo/kit-badge @uilo/kit-button
```

## 使用组件

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UCard } from '@uilo/kit-card';
</script>

<template>
  <UCard>
    <UButton variant="primary">安装应用</UButton>
  </UCard>
</template>
```

## 组件配置

应用入口可统一设置语言、密度与浮层挂载点：

```ts
import { UiloConfigProvider, zhCN } from '@uilo/kit-config';
import { createApp } from 'vue';

createApp(App)
  .use(UiloConfigProvider, { config: { locale: zhCN, localeName: 'zh-CN', size: 'md' } })
  .mount('#app');
```

## 主题

```ts
import { setTheme } from '@uilo/kit-tokens';

setTheme('system', { persistKey: 'uilo-theme' });
```

完整的主题与品牌定制见[主题定制](/zh-CN/guide/theme)。

## 类型

组件包自带类型声明；`vue-tsc` 下直接获得 props、事件与插槽提示。

## 下一步

- [安装](/zh-CN/guide/installation)
- [框架集成](/zh-CN/guide/integrations)
- [Design tokens](/zh-CN/guide/tokens)
- [组件总览](/zh-CN/components/)
- [演练场](/zh-CN/playground)
