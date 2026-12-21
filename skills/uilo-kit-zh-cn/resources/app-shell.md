---
name: uilo-kit-zh-cn-app-shell
description: "页面级骨架布局：由页头、侧栏、主内容与页脚组合；含页头或页脚时自动纵向排列，其余情况横向排列。"
---
# UAppShell 应用骨架

- 包：`@uilo/kit-app-shell`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/app-shell
- 分类：布局

页面级骨架布局：由页头、侧栏、主内容与页脚组合；含页头或页脚时自动纵向排列，其余情况横向排列。

## 安装

```bash
pnpm add @uilo/kit-app-shell
```

## 使用

```ts
import { UAppShell } from '@uilo/kit-app-shell';
```

## 示例

### 基础骨架

```vue
<script setup lang="ts">
import { UAppAside, UAppFooter, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
</script>

<template>
  <UAppShell class="shell">
    <UAppHeader class="shell__header">页头</UAppHeader>
    <UAppShell>
      <UAppAside class="shell__aside" width="min(160px, 45%)">侧栏</UAppAside>
      <UAppMain class="shell__main">主内容</UAppMain>
    </UAppShell>
    <UAppFooter class="shell__footer">页脚</UAppFooter>
  </UAppShell>
</template>

<style scoped>
.shell {
  height: var(--uilo-size-280);
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.shell__header,
.shell__footer,
.shell__aside {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.shell__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

### 排列方向

```vue
<script setup lang="ts">
import { UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
</script>

<template>
  <div class="direction-demo">
    <div class="direction-demo__item">
      <span class="direction-demo__label">强制横向</span>
      <UAppShell direction="horizontal" class="direction-demo__shell">
        <UAppHeader class="direction-demo__header" height="100%">页头</UAppHeader>
        <UAppMain class="direction-demo__main">主内容</UAppMain>
      </UAppShell>
    </div>
    <div class="direction-demo__item">
      <span class="direction-demo__label">强制纵向</span>
      <UAppShell direction="vertical" class="direction-demo__shell">
        <UAppHeader class="direction-demo__header">页头</UAppHeader>
        <UAppMain class="direction-demo__main">主内容</UAppMain>
      </UAppShell>
    </div>
  </div>
</template>

<style scoped>
.direction-demo {
  display: flex;
  gap: var(--uilo-space-4);
}

.direction-demo__item {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.direction-demo__label {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.direction-demo__shell {
  height: calc(180 * var(--uilo-unit));
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.direction-demo__header {
  display: flex;
  align-items: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.direction-demo__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

### 可折叠侧栏与图标菜单

```vue
<script setup lang="ts">
import { UMenu, type MenuItem } from '@uilo/kit-menu';
import { computed, ref } from 'vue';

import { UAppAside, UAppFooter, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';

const items: MenuItem[] = [
  { key: 'dashboard', label: '仪表盘', icon: 'grid' },
  { key: 'orders', label: '订单', icon: 'list' },
  { key: 'settings', label: '设置', icon: 'settings' },
];
const active = ref('dashboard');
const collapsed = ref(false);
const current = computed(() => items.find((item) => item.key === active.value)?.label ?? '');
</script>

<template>
  <UAppShell class="shell">
    <UAppHeader class="shell__header">控制台</UAppHeader>
    <UAppShell>
      <UAppAside
        v-model:collapsed="collapsed"
        class="shell__aside"
        width="min(180px, 45%)"
        collapsible
        toggle-placement="edge"
        label="侧栏"
        toggle-label="折叠侧栏"
      >
        <template #header>Uilo</template>
        <UMenu v-model="active" :items="items" :collapsed="collapsed" label="侧边导航" />
      </UAppAside>
      <UAppMain class="shell__main">当前页面：{{ current }}</UAppMain>
    </UAppShell>
    <UAppFooter class="shell__footer">Uilo</UAppFooter>
  </UAppShell>
</template>

<style scoped>
.shell {
  height: calc(340 * var(--uilo-unit));
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.shell__header {
  border-radius: var(--uilo-radius-lg) var(--uilo-radius-lg) 0 0;
}

.shell__footer {
  border-radius: 0 0 var(--uilo-radius-lg) var(--uilo-radius-lg);
}

.shell__header,
.shell__footer {
  display: flex;
  align-items: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.shell__aside {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.shell__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

### 折叠按钮位置

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UAppAside } from '@uilo/kit-app-shell';

const edge = ref(false);
const header = ref(false);
const footer = ref(true);
const manual = ref(false);
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">edge：贴边按钮</h3>
      <UAppAside
        v-model:collapsed="edge"
        class="placements__aside"
        width="min(160px, 45%)"
        collapsible
        tag="nav"
        label="贴边按钮侧栏"
        toggle-label="折叠侧栏"
        toggle-placement="edge"
      >
        侧栏内容
      </UAppAside>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">header：顶部按钮</h3>
      <UAppAside
        v-model:collapsed="header"
        class="placements__aside"
        width="min(160px, 45%)"
        collapsible
        collapsed-width="min(56px, 20%)"
        collapsed-label="侧"
        label="顶部按钮侧栏"
        toggle-label="折叠侧栏"
        toggle-placement="header"
      >
        <template #header>Uilo</template>
        <template #toggle="{ collapsed }">{{ collapsed ? '»' : '«' }}</template>
        侧栏内容
      </UAppAside>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">footer：底部按钮</h3>
      <UAppAside
        v-model:collapsed="footer"
        class="placements__aside"
        width="min(160px, 45%)"
        collapsible
        label="底部按钮侧栏"
        toggle-label="折叠侧栏"
        toggle-placement="footer"
      >
        <template #icon>★</template>
        侧栏内容
        <template #footer>状态</template>
      </UAppAside>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">none：宿主控制</h3>
      <UButton variant="secondary" size="sm" @click="manual = !manual">
        {{ manual ? '展开侧栏' : '折叠侧栏' }}
      </UButton>
      <UAppAside
        v-model:collapsed="manual"
        class="placements__aside"
        width="min(160px, 45%)"
        label="宿主控制侧栏"
        toggle-placement="none"
      >
        侧栏内容
      </UAppAside>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  flex: 1 1 45%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.placements__aside {
  height: calc(140 * var(--uilo-unit));
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
  color: var(--uilo-color-text-secondary);
}
</style>
```

## API

### UAppAside

#### 属性

| 属性               | 类型                      | 默认值                                    | 说明                                                                                                                                |
| ------------------ | ------------------------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `width?`           | `string`                  | `'var(--uilo-app-aside-width)'`           | 展开宽度，任意 CSS 长度。                                                                                                           |
| `collapsedWidth?`  | `string`                  | `'var(--uilo-app-aside-collapsed-width)'` | 折叠宽度。                                                                                                                          |
| `collapsed?`       | `boolean`                 | `false`                                   | 是否折叠。                                                                                                                          |
| `collapsible?`     | `boolean`                 | `false`                                   | 是否显示折叠按钮。                                                                                                                  |
| `toggleLabel?`     | `string`                  | `''`                                      | 折叠按钮的可访问名称；为空时不显示按钮。                                                                                            |
| `togglePlacement?` | `AppAsideTogglePlacement` | `'edge'`                                  | 折叠按钮位置：`edge` 贴侧栏右侧边缘，`header` 顶部区域，`footer` 底部区域，`none` 不自带按钮（由宿主用 `v-model:collapsed` 控制）。 |
| `collapsedLabel?`  | `string`                  | `''`                                      | 折叠后显示的文本 icon（如首字或缩写）。                                                                                             |
| `label?`           | `string`                  | `''`                                      | 侧栏的可访问名称。                                                                                                                  |
| `mobileMode?`      | `'inline' \| 'overlay'`   | `'inline'`                                | 紧凑触屏下的呈现方式：inline 保持流内，overlay 改为覆盖层（配合外部 v-model:collapsed 控制开关）。                                  |
| `tag?`             | `string`                  | `'aside'`                                 | 根元素标签。                                                                                                                        |

#### 事件

| 事件               | 参数                   | 说明           |
| ------------------ | ---------------------- | -------------- |
| `update:collapsed` | `[collapsed: boolean]` | 折叠状态变化。 |

#### 插槽

| 插槽      | 参数                 | 说明                                               |
| --------- | -------------------- | -------------------------------------------------- |
| `default` | —                    | 主内容。                                           |
| `header`  | —                    | 顶部内容。                                         |
| `footer`  | —                    | 底部内容。                                         |
| `icon`    | —                    | 折叠时展示的 icon；优先于 `collapsedLabel`。       |
| `toggle`  | `collapsed: boolean` | 自定义折叠按钮内容；按钮与 aria 属性仍由组件提供。 |

### UAppFooter

#### 属性

| 属性      | 类型     | 默认值                            | 说明                  |
| --------- | -------- | --------------------------------- | --------------------- |
| `height?` | `string` | `'var(--uilo-app-footer-height)'` | 高度，任意 CSS 长度。 |
| `tag?`    | `string` | `'footer'`                        | 根元素标签。          |

#### 插槽

| 插槽      | 参数 | 说明     |
| --------- | ---- | -------- |
| `default` | —    | 子元素。 |

### UAppHeader

#### 属性

| 属性      | 类型     | 默认值                            | 说明                  |
| --------- | -------- | --------------------------------- | --------------------- |
| `height?` | `string` | `'var(--uilo-app-header-height)'` | 高度，任意 CSS 长度。 |
| `tag?`    | `string` | `'header'`                        | 根元素标签。          |

#### 插槽

| 插槽      | 参数 | 说明     |
| --------- | ---- | -------- |
| `default` | —    | 子元素。 |

### UAppMain

#### 属性

| 属性   | 类型     | 默认值   | 说明         |
| ------ | -------- | -------- | ------------ |
| `tag?` | `string` | `'main'` | 根元素标签。 |

#### 插槽

| 插槽      | 参数 | 说明     |
| --------- | ---- | -------- |
| `default` | —    | 子元素。 |

### UAppShell

#### 属性

| 属性         | 类型                          | 默认值   | 说明                                                                |
| ------------ | ----------------------------- | -------- | ------------------------------------------------------------------- |
| `direction?` | `AppShellDirection \| 'auto'` | `'auto'` | 排列方向；默认为 `auto`，含页头或页脚时自动纵向排列。               |
| `hasSider?`  | `boolean`                     | `—`      | 是否包含侧栏；用于显式横向排列，避免 SSR 或动态插槽下自动判断抖动。 |
| `tag?`       | `string`                      | `'div'`  | 根元素标签。                                                        |

#### 插槽

| 插槽      | 参数 | 说明     |
| --------- | ---- | -------- |
| `default` | —    | 子元素。 |

### 类型定义

#### `AppAsideTogglePlacement`

折叠按钮位置。

```ts
'edge' | 'header' | 'footer' | 'none';
```

#### `AppShellDirection`

骨架排列方向。

```ts
'horizontal' | 'vertical';
```
