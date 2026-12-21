---
name: uilo-kit-zh-cn-link
description: "链接组件：支持普通地址与站内路由跳转（经 kit-navigation），带激活态、导航守卫与自定义渲染。"
---
# ULink 链接

- 包：`@uilo/kit-link`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/link
- 分类：基础

链接组件：支持普通地址与站内路由跳转（经 kit-navigation），带激活态、导航守卫与自定义渲染。

## 安装

```bash
pnpm add @uilo/kit-link
```

## 使用

```ts
import { ULink } from '@uilo/kit-link';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { ULink } from '@uilo/kit-link';
</script>

<template>
  <ULink href="https://example.com" target="_blank">打开示例站点</ULink>
</template>
```

### 下划线模式与禁用

```vue
<script setup lang="ts">
import { ULink } from '@uilo/kit-link';
</script>

<template>
  <div class="link-features">
    <section class="demo-item">
      <h3 class="demo-item__title">语义色</h3>
      <div class="link-features__row">
        <ULink href="#link-features" variant="primary">主要</ULink>
        <ULink href="#link-features" variant="muted">次要</ULink>
        <ULink href="#link-features" variant="success">成功</ULink>
        <ULink href="#link-features" variant="warning">警告</ULink>
        <ULink href="#link-features" variant="info">信息</ULink>
        <ULink href="#link-features" variant="danger">危险</ULink>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">外部链接</h3>
      <ULink href="https://example.com" target="_blank" rel="noopener" underline>
        外部链接（带下划线）
      </ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">下划线模式</h3>
      <div class="link-features__row">
        <ULink href="#link-features" underline="always">始终</ULink>
        <ULink href="#link-features" underline="hover">悬停</ULink>
        <ULink href="#link-features" underline="never">从不</ULink>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用状态</h3>
      <ULink href="#link-features" disabled>禁用链接</ULink>
    </section>
  </div>
</template>

<style scoped>
.link-features {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-4);
}

.link-features__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### 路由跳转

```vue
<script setup lang="ts">
import { LOCATION_KEY, createLocation, createRouterStrategy } from '@uilo/kit-navigation';
import { provide } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';

import { ULink } from '@uilo/kit-link';

const Page = { render: () => null };
const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/', component: Page },
    { path: '/apps', component: Page },
    { path: '/settings', component: Page },
  ],
});

provide(
  LOCATION_KEY,
  createLocation({ throttle: false, strategies: [createRouterStrategy({ router })] }),
);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">基础路由链接</h3>
      <ULink :to="'/apps'">应用列表</ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">弱化样式</h3>
      <ULink :to="'/settings'" variant="muted" underline>设置</ULink>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### 守卫与禁用

```vue
<script setup lang="ts">
import { LOCATION_KEY, createLocation, createRouterStrategy } from '@uilo/kit-navigation';
import { provide, ref } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';

import { ULink } from '@uilo/kit-link';

const Page = { render: () => null };
const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/', component: Page },
    { path: '/apps', component: Page },
  ],
});

provide(
  LOCATION_KEY,
  createLocation({
    throttle: false,
    openExternal: () => undefined,
    strategies: [createRouterStrategy({ router })],
  }),
);

const allowed = ref(false);
const beforeNavigate = (): boolean => allowed.value;
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">守卫拦截</h3>
      <ULink :to="'/apps'" :before-navigate="beforeNavigate">
        受守卫保护（当前{{ allowed ? '允许' : '阻止' }}）
      </ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用状态</h3>
      <ULink :to="'/apps'" disabled>已禁用</ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">外部链接</h3>
      <ULink href="https://example.com">外部链接</ULink>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--uilo-space-3);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### 替换、新窗口与自定义

```vue
<script setup lang="ts">
import { LOCATION_KEY, createLocation, createRouterStrategy } from '@uilo/kit-navigation';
import { provide } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';

import { ULink } from '@uilo/kit-link';

const Page = { render: () => null };
const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/', component: Page },
    { path: '/apps', component: Page },
  ],
});

provide(
  LOCATION_KEY,
  createLocation({
    throttle: false,
    openExternal: () => undefined,
    strategies: [createRouterStrategy({ router })],
  }),
);
</script>

<template>
  <div class="link-router-features">
    <section class="demo-item">
      <h3 class="demo-item__title">首页（replace）</h3>
      <ULink
        to="/"
        replace
        active-class="is-current"
        exact-active-class="is-current-exact"
        aria-current-value="page"
      >
        首页（replace）
      </ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">外部链接</h3>
      <ULink href="https://example.com" target="_blank" rel="noopener noreferrer"> 外部链接 </ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用状态</h3>
      <ULink href="#link-router-features" disabled>禁用链接</ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">链接样式</h3>
      <ULink href="#link-router-features" custom>
        <template #custom="{ href, isActive, navigate }">
          <a :href="href" class="link-router-features__custom" @click.prevent="navigate($event)">
            自定义渲染（{{ isActive ? '激活' : '未激活' }}）
          </a>
        </template>
      </ULink>
    </section>
  </div>
</template>

<style scoped>
.link-router-features {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.link-router-features__custom {
  color: var(--uilo-color-action-primary);
  text-decoration: underline;
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## API

### 属性

| 属性                | 类型                                                                                                  | 默认值              | 说明                                                                                                                         |
| ------------------- | ----------------------------------------------------------------------------------------------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `href?`             | `string`                                                                                              | `''`                | 链接地址；点击统一经 `@uilo/kit-navigation` 导航（外链按策略打开）；宿主未提供 Location 时使用内置默认配置（等价原生跳转）。 |
| `to?`               | `RouteLocationRaw`                                                                                    | `—`                 | 路由目标；提供时经 `@uilo/kit-navigation` 导航并计算激活态。                                                                 |
| `replace?`          | `boolean`                                                                                             | `false`             | 路由跳转使用 replace。                                                                                                       |
| `target?`           | `'_self' \| '_blank'`                                                                                 | `'_self'`           | 打开方式；`_blank` 统一经 `location.openExternal`（默认实例使用 `window.open`）。                                            |
| `variant?`          | `LinkVariant`                                                                                         | `'primary'`         | 视觉层级。                                                                                                                   |
| `underline?`        | `boolean \| 'always' \| 'hover' \| 'never'`                                                           | `false`             | 下划线模式；`true` 等价 `always`，`false` 等价 `hover`。                                                                     |
| `rel?`              | `string`                                                                                              | `—`                 | 链接的 rel 属性；不传时 target=_blank 自动使用 noopener noreferrer。                                                         |
| `disabled?`         | `boolean`                                                                                             | `false`             | 是否禁用。                                                                                                                   |
| `activeClass?`      | `string`                                                                                              | `'is-active'`       | 路由命中的类名。                                                                                                             |
| `exactActiveClass?` | `string`                                                                                              | `'is-exact-active'` | 路由精确命中的类名。                                                                                                         |
| `ariaCurrentValue?` | `'page' \| 'step' \| 'location' \| 'date' \| 'time' \| 'true' \| 'false'`                             | `'page'`            | 精确命中时 aria-current 的值。                                                                                               |
| `beforeNavigate?`   | `(     to: RouteLocationRaw \| undefined,     event?: MouseEvent,   ) => boolean \| Promise<boolean>` | `—`                 | 导航守卫；返回 false 取消跳转。                                                                                              |
| `custom?`           | `boolean`                                                                                             | `false`             | 自定义渲染模式，通过插槽暴露 href 与状态。                                                                                   |

### 事件

| 事件    | 参数                  | 说明         |
| ------- | --------------------- | ------------ |
| `click` | `[event: MouseEvent]` | 点击时触发。 |

### 实例方法

| 方法    | 类型                        | 说明       |
| ------- | --------------------------- | ---------- |
| `root`  | `HTMLAnchorElement \| null` | 根元素。   |
| `focus` | `() => void`                | 聚焦链接。 |

### 插槽

| 插槽         | 参数 | 说明         |
| ------------ | ---- | ------------ |
| `default`    | —    | 链接文本。   |
| `icon`       | —    | 左侧图标。   |
| `icon-right` | —    | 右侧图标。   |
| `custom`     | —    | 自定义渲染。 |

### 类型定义

#### `LinkVariant`

链接视觉层级。

```ts
'primary' | 'muted' | 'success' | 'warning' | 'info' | 'danger';
```

#### `CustomSlotProps`

自定义渲染插槽参数。

| 字段            | 类型                                    | 默认值 | 说明                   |
| --------------- | --------------------------------------- | ------ | ---------------------- |
| `href`          | `string \| undefined`                   | `—`    | 最终渲染地址。         |
| `isActive`      | `boolean`                               | `—`    | 是否命中当前路由。     |
| `isExactActive` | `boolean`                               | `—`    | 是否精确命中当前路由。 |
| `navigate`      | `(event?: MouseEvent) => Promise<void>` | `—`    | 执行导航。             |
