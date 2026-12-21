---
name: uilo-kit-zh-cn-menu
description: "导航菜单，支持纵向/水平排列、折叠图标模式、禁用项与键盘导航。"
---
# UMenu 菜单

- 包：`@uilo/kit-menu`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/menu
- 分类：导航

导航菜单，支持纵向/水平排列、折叠图标模式、禁用项与键盘导航。

## 安装

```bash
pnpm add @uilo/kit-menu
```

## 使用

```ts
import { UMenu } from '@uilo/kit-menu';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UAppAside, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { computed, ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const items = [
  { key: 'overview', label: '概览' },
  { key: 'activity', label: '动态' },
  { key: 'settings', label: '设置' },
];
const active = ref('overview');
const current = computed(() => items.find((item) => item.key === active.value)?.label ?? '');
</script>

<template>
  <UAppShell class="layout">
    <UAppHeader class="layout__header">工作台</UAppHeader>
    <UAppShell>
      <UAppAside class="layout__aside" width="160px">
        <UMenu v-model="active" :items="items" label="主导航" />
      </UAppAside>
      <UAppMain class="layout__main">当前页面：{{ current }}</UAppMain>
    </UAppShell>
  </UAppShell>
</template>

<style scoped>
.layout {
  height: var(--uilo-size-220);
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
}

.layout__header {
  display: flex;
  align-items: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.layout__aside {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-right: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.layout__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

### 水平排列

```vue
<script setup lang="ts">
import { UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { computed, ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const items = [
  { key: 'overview', label: '概览' },
  { key: 'activity', label: '动态' },
  { key: 'settings', label: '设置' },
];
const active = ref('overview');
const current = computed(() => items.find((item) => item.key === active.value)?.label ?? '');
</script>

<template>
  <UAppShell class="layout">
    <UAppHeader class="layout__header">
      <UMenu v-model="active" :items="items" orientation="horizontal" label="视图切换" />
    </UAppHeader>
    <UAppMain class="layout__main">当前视图：{{ current }}</UAppMain>
  </UAppShell>
</template>

<style scoped>
.layout {
  height: var(--uilo-size-220);
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
}

.layout__header {
  display: flex;
  align-items: center;
  background: var(--uilo-color-bg-subtle);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.layout__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

### 禁用项

```vue
<script setup lang="ts">
import { UAppAside, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { computed, ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const items = [
  { key: 'profile', label: '个人资料' },
  { key: 'security', label: '安全设置' },
  { key: 'billing', label: '账单', disabled: true },
  { key: 'team', label: '团队', disabled: true },
];
const active = ref('profile');
const current = computed(() => items.find((item) => item.key === active.value)?.label ?? '');
</script>

<template>
  <UAppShell class="layout">
    <UAppHeader class="layout__header">账户设置</UAppHeader>
    <UAppShell>
      <UAppAside class="layout__aside" width="180px">
        <UMenu v-model="active" :items="items" label="账户导航" />
      </UAppAside>
      <UAppMain class="layout__main">当前页面：{{ current }}（账单与团队暂不可用）</UAppMain>
    </UAppShell>
  </UAppShell>
</template>

<style scoped>
.layout {
  height: var(--uilo-size-220);
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
}

.layout__header {
  display: flex;
  align-items: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.layout__aside {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-right: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.layout__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

### 受控与选择事件

```vue
<script setup lang="ts">
import { UAppAside, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { ref } from 'vue';

import { UMenu } from '@uilo/kit-menu';

const items = [
  { key: 'home', label: '首页' },
  { key: 'apps', label: '应用' },
  { key: 'settings', label: '设置' },
];
const active = ref('home');
const lastSelected = ref('首页');

const onSelect = (key: string): void => {
  lastSelected.value = items.find((item) => item.key === key)?.label ?? key;
};
</script>

<template>
  <UAppShell class="layout">
    <UAppHeader class="layout__header">主导航</UAppHeader>
    <UAppShell>
      <UAppAside class="layout__aside" width="160px">
        <UMenu v-model="active" :items="items" label="主导航" @select="onSelect" />
      </UAppAside>
      <UAppMain class="layout__main">最近选择：{{ lastSelected }}</UAppMain>
    </UAppShell>
  </UAppShell>
</template>

<style scoped>
.layout {
  height: var(--uilo-size-220);
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
}

.layout__header {
  display: flex;
  align-items: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.layout__aside {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
  border-right: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.layout__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

### 折叠为图标模式

```vue
<script setup lang="ts">
import { UAppAside, UAppMain, UAppShell } from '@uilo/kit-app-shell';
import { computed, ref } from 'vue';

import { UMenu, type MenuItem } from '@uilo/kit-menu';

const items: MenuItem[] = [
  { key: 'home', label: '首页', icon: 'home' },
  { key: 'files', label: '文件', icon: 'folder' },
  { key: 'settings', label: '设置', icon: 'settings' },
];
const active = ref('home');
const collapsed = ref(false);
const current = computed(() => items.find((item) => item.key === active.value)?.label ?? '');
</script>

<template>
  <UAppShell class="menu-collapsed">
    <UAppAside
      v-model:collapsed="collapsed"
      class="menu-collapsed__aside"
      width="160px"
      collapsible
      toggle-placement="header"
      label="菜单布局侧栏"
      toggle-label="折叠菜单"
    >
      <UMenu v-model="active" :items="items" :collapsed="collapsed" label="主导航" />
    </UAppAside>
    <UAppMain class="menu-collapsed__main">当前页面：{{ current }}</UAppMain>
  </UAppShell>
</template>

<style scoped>
.menu-collapsed {
  height: calc(200 * var(--uilo-unit));
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.menu-collapsed__aside {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.menu-collapsed__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

## API

### 属性

| 属性           | 类型              | 默认值       | 说明             |
| -------------- | ----------------- | ------------ | ---------------- |
| `items?`       | `MenuItem[]`      | `[]`         | 菜单项。         |
| `modelValue?`  | `string`          | `''`         | 当前选中项。     |
| `orientation?` | `MenuOrientation` | `'vertical'` | 排列方向。       |
| `label?`       | `string`          | `''`         | 可访问名称。     |
| `collapsed?`   | `boolean`         | `false`      | 折叠为图标模式。 |

### 事件

| 事件                | 参数            | 说明               |
| ------------------- | --------------- | ------------------ |
| `update:modelValue` | `[key: string]` | 选中项变化。       |
| `select`            | `[key: string]` | 选中项变化后触发。 |

### 类型定义

#### `MenuItem`

菜单项。

| 字段        | 类型       | 默认值  | 说明                                                        |
| ----------- | ---------- | ------- | ----------------------------------------------------------- |
| `key`       | `string`   | `—`     | 唯一键。                                                    |
| `label`     | `string`   | `—`     | 可见文本。                                                  |
| `icon?`     | `IconName` | `—`     | 图标名；折叠时仅显示图标，无图标时回退为文本 icon（首字）。 |
| `disabled?` | `boolean`  | `false` | 是否禁用。                                                  |

#### `MenuOrientation`

菜单方向。

```ts
'vertical' | 'horizontal';
```
