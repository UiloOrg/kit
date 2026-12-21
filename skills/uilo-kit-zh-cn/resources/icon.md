---
name: uilo-kit-zh-cn-icon
description: "统一图标尺寸与可访问性；内置常用预置图标，也支持 SVG 插槽自定义。"
---
# UIcon 图标

- 包：`@uilo/kit-icon`
- 起始版本：0.1.1
- 文档：https://uiloorg.github.io/kit/zh-CN/components/icon
- 分类：基础

统一图标尺寸与可访问性；内置常用预置图标，也支持 SVG 插槽自定义。

## 安装

```bash
pnpm add @uilo/kit-icon
```

## 使用

```ts
import { UIcon } from '@uilo/kit-icon';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">基础图标</h3>
      <UIcon name="search" label="搜索" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">预设图标</h3>
      <UIcon name="settings" label="设置" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">状态图标</h3>
      <UIcon name="check" label="完成" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义颜色</h3>
      <UIcon name="heart" size="lg" color="var(--uilo-color-state-danger)" label="收藏" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">描边宽度</h3>
      <UIcon name="star" size="lg" :stroke-width="1.5" label="星标" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(var(--uilo-size-160), 100%), 1fr));
  gap: var(--uilo-space-4);
  color: var(--uilo-color-text-primary);
}

.demo-item {
  display: grid;
  justify-items: start;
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

### 全部图标

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { copyText } from '@uilo/kit-clipboard';
import { onBeforeUnmount, ref } from 'vue';

import { UIcon, iconRegistry } from '@uilo/kit-icon';

const icons = Object.entries(iconRegistry);
const copied = ref('');
let timer: ReturnType<typeof setTimeout> | null = null;

const copy = async (name: string): Promise<void> => {
  try {
    await copyText(name);
    copied.value = name;
  } catch {
    copied.value = '';
    return;
  }
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    copied.value = '';
  }, 1500);
};

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer);
});
</script>

<template>
  <ul class="all-icons">
    <li v-for="[name, icon] in icons" :key="name" class="all-icons__item">
      <UButton
        variant="ghost"
        class="all-icons__button"
        :aria-label="`复制 ${name}`"
        @click="copy(name)"
      >
        <UIcon size="lg"><component :is="icon" /></UIcon>
        <span class="all-icons__name">{{ copied === name ? '已复制' : name }}</span>
      </UButton>
    </li>
  </ul>
</template>

<style scoped>
.all-icons {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(var(--uilo-size-120), 100%), 1fr));
  gap: var(--uilo-space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

.all-icons__item {
  display: flex;
  min-width: 0;
}

.all-icons__button {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  gap: var(--uilo-space-2);
  height: auto;
  padding: var(--uilo-space-3);
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: transparent;
  color: var(--uilo-color-text-primary);
  white-space: normal;
}

.all-icons__button:hover {
  border-color: var(--uilo-color-action-primary);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-primary);
}

.all-icons__name {
  font-size: var(--uilo-font-size-12);
  color: var(--uilo-color-text-secondary);
  word-break: break-all;
  text-align: center;
}
</style>
```

### 预设图标

```vue
<script setup lang="ts">
import { UIcon, UIconRefresh, UIconSearch, UIconSettings } from '@uilo/kit-icon';
</script>

<template>
  <div class="preset-demo">
    <section class="demo-item">
      <h3 class="demo-item__title">预设图标</h3>
      <div class="preset-demo__row">
        <UIcon name="search" size="lg" label="搜索" />
        <UIcon name="settings" size="lg" label="设置" />
        <UIcon name="close" size="lg" label="关闭" />
        <UIcon name="user" size="lg" label="用户" />
        <UIcon name="check" size="lg" label="完成" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">按名导入</h3>
      <div class="preset-demo__row">
        <UIconSearch :size="24" aria-label="Named import" />
        <UIconSettings :size="32" />
        <UIconRefresh spin :size="24" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">像素尺寸</h3>
      <div class="preset-demo__row preset-demo__row--muted">
        <UIcon name="star" :size="20" />
        <UIcon name="heart" :size="20" />
        <UIcon name="bell" :size="20" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.preset-demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.preset-demo__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.preset-demo__row--muted {
  color: var(--uilo-color-text-secondary);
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

### 状态图标

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">加载动画</h3>
      <UIcon name="refresh" spin size="lg" label="加载中" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">完成状态</h3>
      <UIcon name="check" size="lg" label="完成" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">继承当前文字颜色</h3>
      <span class="color-row">
        <span class="color-sample is-success">
          <UIcon name="check" size="lg" />
          <span>成功</span>
        </span>
        <span class="color-sample is-danger">
          <UIcon name="close" size="lg" />
          <span>错误</span>
        </span>
      </span>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(var(--uilo-size-160), 100%), 1fr));
  gap: var(--uilo-space-4);
  color: var(--uilo-color-text-primary);
}

.color-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.color-sample {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
  font-size: var(--uilo-font-size-13);
}

.color-sample.is-success {
  color: var(--uilo-color-state-success);
}

.color-sample.is-danger {
  color: var(--uilo-color-state-danger);
}

.demo-item {
  display: grid;
  justify-items: start;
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

| 属性           | 类型                 | 默认值      | 说明                                                        |
| -------------- | -------------------- | ----------- | ----------------------------------------------------------- |
| `size?`        | `IconSize \| number` | `'md'`      | 尺寸档位或像素值；档位未传入时跟随全局配置，未配置回退 md。 |
| `name?`        | `IconName`           | `undefined` | 预置图标名称；使用插槽时可省略。                            |
| `label?`       | `string`             | `—`         | 可访问名称；不传时按装饰性图标处理（aria-hidden）。         |
| `spin?`        | `boolean`            | `false`     | 是否旋转，用于加载态。                                      |
| `color?`       | `string`             | `''`        | 图标颜色；不传时继承当前文字颜色。                          |
| `strokeWidth?` | `number \| string`   | `—`         | SVG 描边宽度；不传时保留图标自身设置。                      |

### 插槽

| 插槽      | 参数 | 说明                                     |
| --------- | ---- | ---------------------------------------- |
| `default` | —    | 自定义 SVG 图标内容；提供后覆盖 `name`。 |

### 类型定义

#### `IconSize`

图标尺寸档位，对应 16 / 20 / 24px。

```ts
'sm' | 'md' | 'lg';
```

#### `IconName`

预置图标名称。

```ts
keyof typeof ICON_PATHS
```

### 函数

#### `createIcon`

```ts
createIcon(name: string, paths: readonly string[]): Component
```

由路径数据生成预置图标组件：24×24 网格、2px 描边、圆角端点，颜色继承 `currentColor`。

| 参数    | 类型                | 默认值 | 说明            |
| ------- | ------------------- | ------ | --------------- |
| `name`  | `string`            | —      | 组件名。        |
| `paths` | `readonly string[]` | —      | 路径 `d` 列表。 |

**返回值**：`Component`

### 变量

| 变量           | 类型                          | 值  | 说明                                                      |
| -------------- | ----------------------------- | --- | --------------------------------------------------------- |
| `ICON_PATHS`   | `unknown`                     | —   | 预置图标的路径数据，统一 24×24 网格、2px 描边、圆角端点。 |
| `iconRegistry` | `Record<IconName, Component>` | —   | 预置图标注册表，供 UIcon 的 name 使用。                   |
