---
name: uilo-kit-zh-cn-avatar
description: "图片头像与文字回退，支持尺寸、形状与在线状态。"
---
# UAvatar 头像

- 包：`@uilo/kit-avatar`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/avatar
- 分类：基础

图片头像与文字回退，支持尺寸、形状与在线状态。

## 安装

```bash
pnpm add @uilo/kit-avatar
```

## 使用

```ts
import { UAvatar } from '@uilo/kit-avatar';
```

## 示例

### 尺寸、形状与在线状态

```vue
<script setup lang="ts">
import { UAvatar } from '@uilo/kit-avatar';

const avatar =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="%234F7CFF"/><circle cx="40" cy="32" r="14" fill="white"/><rect x="18" y="50" width="44" height="22" rx="11" fill="white"/></svg>';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">基础头像</h3>
      <UAvatar :src="avatar" :size="72" shape="circle" status="online" alt="示例头像" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">尺寸</h3>
      <UAvatar :src="avatar" size="lg" status="busy" alt="示例头像" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">中等尺寸</h3>
      <UAvatar name="王小明" size="md" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">文本头像</h3>
      <UAvatar name="An" shape="square" status="offline" alt="An" />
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

### 图片填充与回退

```vue
<script setup lang="ts">
import { UAvatar } from '@uilo/kit-avatar';

const image =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 40 40%22%3E%3Crect width=%2240%22 height=%2240%22 fill=%22%234F7CFF%22/%3E%3Ccircle cx=%2220%22 cy=%2216%22 r=%227%22 fill=%22white%22/%3E%3Cpath d=%22M8 36c2-8 8-11 12-11s10 3 12 11%22 fill=%22white%22/%3E%3C/svg%3E';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">图片填充</h3>
      <UAvatar :src="image" alt="示例头像" name="示例用户" fit="contain" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">加载失败回退</h3>
      <UAvatar src="/broken.png" name="示例用户" alt="示例用户" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">alt 首字母回退</h3>
      <UAvatar src="/broken.png" alt="Ada Lovelace" />
    </section>
  </div>
</template>

<style scoped>
.example-stack {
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

### 图片、文字回退与自定义插槽

```vue
<script setup lang="ts">
import { UAvatar } from '@uilo/kit-avatar';

const avatar =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="%2322C55E"/><circle cx="40" cy="32" r="14" fill="white"/><rect x="18" y="50" width="44" height="22" rx="11" fill="white"/></svg>';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">基础头像</h3>
      <UAvatar :src="avatar" size="lg" alt="示例头像" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">大尺寸</h3>
      <UAvatar name="王小明" size="lg" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义内容</h3>
      <UAvatar size="lg" alt="自定义内容">
        <UAvatar name="内" size="sm" />
      </UAvatar>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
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

## API

### 属性

| 属性           | 类型                                     | 默认值     | 说明                                                        |
| -------------- | ---------------------------------------- | ---------- | ----------------------------------------------------------- |
| `src?`         | `string`                                 | `''`       | 图片地址；加载失败时回退到文字或插槽。                      |
| `srcset?`      | `string`                                 | `''`       | 响应式图片候选集。                                          |
| `sizes?`       | `string`                                 | `''`       | 响应式图片尺寸提示。                                        |
| `draggable?`   | `boolean`                                | `true`     | 是否允许拖拽图片。                                          |
| `crossOrigin?` | `'anonymous' \| 'use-credentials' \| ''` | `—`        | 图片跨域策略。                                              |
| `loading?`     | `'eager' \| 'lazy'`                      | `—`        | 图片加载优先级。                                            |
| `alt?`         | `string`                                 | `''`       | 图片替代文本；为空时整块按装饰性内容处理。                  |
| `name?`        | `string`                                 | `''`       | 显示名称，用于无图时生成回退文字（取名称后两字）。          |
| `size?`        | `AvatarSize \| number`                   | `'md'`     | 尺寸档位或像素值；档位未传入时跟随全局配置，未配置回退 md。 |
| `shape?`       | `AvatarShape`                            | `'circle'` | 形状。                                                      |
| `fit?`         | `AvatarFit`                              | `'cover'`  | 图片填充方式。                                              |
| `status?`      | `AvatarStatus`                           | `—`        | 在线状态点；不传时不渲染。                                  |

### 事件

| 事件    | 参数             | 说明                 |
| ------- | ---------------- | -------------------- |
| `error` | `[event: Event]` | 图片加载失败时触发。 |

### 插槽

| 插槽       | 参数 | 说明                         |
| ---------- | ---- | ---------------------------- |
| `default`  | —    | 无图片时的自定义内容。       |
| `fallback` | —    | 图片失败或缺失时的回退内容。 |
| `status`   | —    | 自定义状态点。               |

### 类型定义

#### `AvatarSize`

头像尺寸档位，对应 32 / 40 / 56px。

```ts
'sm' | 'md' | 'lg';
```

#### `AvatarShape`

头像形状。

```ts
'circle' | 'square';
```

#### `AvatarFit`

图片填充方式。

```ts
'cover' | 'contain' | 'fill' | 'none';
```

#### `AvatarStatus`

头像在线状态。

```ts
'online' | 'offline' | 'busy';
```
