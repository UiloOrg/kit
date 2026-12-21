---
name: uilo-kit-zh-cn-carousel
description: "图片轮播：自动播放、循环、指示器、箭头、悬停暂停与键盘切换，尊重减少动画偏好。"
---
# UCarousel 轮播

- 包：`@uilo/kit-carousel`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/carousel
- 分类：数据

图片轮播：自动播放、循环、指示器、箭头、悬停暂停与键盘切换，尊重减少动画偏好。

## 安装

```bash
pnpm add @uilo/kit-carousel
```

## 使用

```ts
import { UCarousel } from '@uilo/kit-carousel';
```

## 示例

### 循环与自动轮播

```vue
<script setup lang="ts">
import { UCarousel } from '@uilo/kit-carousel';

const items = [
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='320'%3E%3Crect width='640' height='320' fill='%234F7CFF'/%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='320'%3E%3Crect width='640' height='320' fill='%2322C55E'/%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='320'%3E%3Crect width='640' height='320' fill='%23F59E0B'/%3E%3C/svg%3E",
];
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">无限循环</h3>
      <div class="demo-carousel">
        <UCarousel
          :items="items"
          autoplay
          :interval="2500"
          arrows
          indicators="number"
          :pause-on-hover="true"
          label="推荐图片"
          prev-label="上一张"
          next-label="下一张"
        />
      </div>
      <p class="demo-note">首尾切换通过克隆项无缝衔接，支持拖动；悬停时暂停自动播放。</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">关闭循环</h3>
      <div class="demo-carousel">
        <UCarousel
          :items="items"
          :loop="false"
          arrows
          indicators="point"
          label="非循环图片"
          prev-label="上一张"
          next-label="下一张"
        />
      </div>
      <p class="demo-note">到达边界后停止，不渲染克隆项。</p>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-6);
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

.demo-carousel {
  width: min(100%, var(--uilo-size-480));
  max-width: 100%;
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 自动轮播

```vue
<script setup lang="ts">
import { UCarousel } from '@uilo/kit-carousel';

const items = [
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='320'%3E%3Crect width='640' height='320' fill='%234F7CFF'/%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='320'%3E%3Crect width='640' height='320' fill='%2322C55E'/%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='320'%3E%3Crect width='640' height='320' fill='%23F59E0B'/%3E%3C/svg%3E",
];
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">自动轮播（悬停暂停）</h3>
      <div class="demo-carousel">
        <UCarousel
          :items="items"
          autoplay
          :interval="2000"
          :pause-on-hover="true"
          arrows
          indicators="number"
        />
      </div>
      <p class="demo-note">每 2 秒自动切换；鼠标悬停时暂停，移出后继续。</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">悬停继续轮播</h3>
      <div class="demo-carousel">
        <UCarousel
          :items="items"
          autoplay
          :interval="2000"
          :pause-on-hover="false"
          arrows
          indicators="number"
        />
      </div>
      <p class="demo-note">关闭悬停暂停后，鼠标停留在轮播上仍会继续自动切换。</p>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-6);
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

.demo-carousel {
  width: min(100%, var(--uilo-size-320));
  max-width: 100%;
}

.demo-note {
  max-width: min(100%, var(--uilo-size-320));
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-relaxed);
}
</style>
```

### 侧边露出与缩放

```vue
<script setup lang="ts">
import { UCarousel } from '@uilo/kit-carousel';

const cover = (from: string, to: string): string =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">` +
      `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/>` +
      `</linearGradient></defs>` +
      `<rect width="640" height="400" fill="url(#g)"/>` +
      `</svg>`,
  )}`;

const items = [
  cover('#4F7CFF', '#22C55E'),
  cover('#F59E0B', '#F43F5E'),
  cover('#8B5CF6', '#0EA5E9'),
];
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">露出前后图片</h3>
      <div class="peek-carousel">
        <UCarousel :items="items" :peek="12" arrows indicators="number" />
      </div>
      <p class="demo-note">左右各露出 12%，提示还有相邻内容。</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">前后图片缩小</h3>
      <div class="peek-carousel">
        <UCarousel :items="items" :peek="12" :scale="0.86" arrows indicators="point" />
      </div>
      <p class="demo-note">非当前图片缩小到 86%，突出当前项。</p>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-6);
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

.peek-carousel {
  width: min(100%, var(--uilo-size-480));
  max-width: 100%;
}

.demo-note {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 纵向轮播

```vue
<script setup lang="ts">
import { UCarousel } from '@uilo/kit-carousel';

const items = ['notice-1', 'notice-2', 'notice-3'];
const colors = ['#4F7CFF', '#22C55E', '#F59E0B'];
</script>

<template>
  <div class="carousel-vertical">
    <UCarousel :items="items" vertical arrows indicators="point" :duration="350">
      <template #item="{ index }">
        <div class="notice" :style="{ background: colors[index] }">
          <strong>公告 {{ index + 1 }}</strong>
          <span>纵向轮播适合公告、活动与消息列表，可上下拖动切换。</span>
        </div>
      </template>
    </UCarousel>
  </div>
</template>

<style scoped>
.carousel-vertical {
  width: min(100%, var(--uilo-size-360));
  max-width: 100%;
  height: calc(260 * var(--uilo-unit));
}

.notice {
  display: grid;
  align-content: center;
  gap: var(--uilo-space-2);
  height: 100%;
  padding: var(--uilo-space-6);
  color: var(--uilo-color-media-fg);
}

.notice strong {
  font-size: var(--uilo-font-size-18);
  font-weight: var(--uilo-font-weight-semibold);
}

.notice span {
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-body);
  opacity: 0.9;
}
</style>
```

### 自定义内容（直播卡片）

```vue
<script setup lang="ts">
import { UImage } from '@uilo/kit-image';

import { UCarousel } from '@uilo/kit-carousel';

const cover = (from: string, to: string): string =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">` +
      `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/>` +
      `</linearGradient></defs>` +
      `<rect width="960" height="540" fill="url(#g)"/>` +
      `</svg>`,
  )}`;

const items = [
  { src: cover('#4F7CFF', '#8B5CF6'), alt: '直播封面一' },
  { src: cover('#0EA5E9', '#22C55E'), alt: '直播封面二' },
  { src: cover('#F59E0B', '#F43F5E'), alt: '直播封面三' },
];
const titles = ['桌面端发布会', '插件开发实战', 'Launcher 更新说明'];
const metas = ['12.4 万观看', '3.2 万观看', '1.8 万观看'];
</script>

<template>
  <div class="carousel-slot">
    <UCarousel :items="items" arrows indicators="number">
      <template #item="{ item, index }">
        <div class="live-slide">
          <UImage class="live-slide__media" :src="item.src" :alt="item.alt" fit="cover" />
          <div class="live-slide__overlay">
            <span class="live-slide__badge">直播</span>
            <strong>{{ titles[index] }}</strong>
            <span>{{ metas[index] }}</span>
          </div>
        </div>
      </template>
    </UCarousel>
  </div>
</template>

<style scoped>
.carousel-slot {
  width: min(100%, var(--uilo-size-480));
  max-width: 100%;
}

.live-slide {
  position: relative;
}

.live-slide__media {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
}

.live-slide__overlay {
  position: absolute;
  inset: auto 0 0;
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-1);
  padding: var(--uilo-space-4);
  color: var(--uilo-color-media-fg);
  background: var(--uilo-color-media-toolbar-bg);
}

.live-slide__badge {
  padding: 0 var(--uilo-space-2);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-state-danger);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-snug);
}

.live-slide__overlay strong {
  font-size: var(--uilo-font-size-16);
  font-weight: var(--uilo-font-weight-semibold);
}

.live-slide__overlay span:last-child {
  font-size: var(--uilo-font-size-12);
  opacity: 0.85;
}
</style>
```

## API

### 属性

| 属性            | 类型                 | 默认值             | 说明                                     |
| --------------- | -------------------- | ------------------ | ---------------------------------------- |
| `items`         | `CarouselItem[]`     | `—`                | 轮播项。                                 |
| `index?`        | `number`             | `—`                | 当前索引。                               |
| `autoplay?`     | `boolean`            | `false`            | 是否自动播放。                           |
| `interval?`     | `number`             | `3000`             | 自动播放间隔（毫秒）。                   |
| `loop?`         | `boolean`            | `true`             | 是否循环。                               |
| `vertical?`     | `boolean`            | `false`            | 是否纵向轮播；纵向模式需父容器给定高度。 |
| `duration?`     | `number`             | `300`              | 切换动画时长（毫秒）。                   |
| `touchable?`    | `boolean`            | `true`             | 是否允许拖动切换。                       |
| `peek?`         | `number`             | `0`                | 前后相邻图片露出的范围（百分比，0–40）。 |
| `scale?`        | `number`             | `1`                | 非当前图片的缩放比例（0.5–1）。          |
| `indicators?`   | `CarouselIndicators` | `'point'`          | 指示器形态。                             |
| `arrows?`       | `boolean`            | `false`            | 是否显示左右箭头。                       |
| `pauseOnHover?` | `boolean`            | `true`             | 悬停时是否暂停自动播放。                 |
| `label?`        | `string`             | `''`               | 轮播区域可访问名称。                     |
| `prevLabel?`    | `string`             | `'Previous slide'` | 上一张按钮的可访问名称。                 |
| `nextLabel?`    | `string`             | `'Next slide'`     | 下一张按钮的可访问名称。                 |

### 事件

| 事件           | 参数              | 说明       |
| -------------- | ----------------- | ---------- |
| `update:index` | `[index: number]` | 索引变化。 |
| `change`       | `[index: number]` | 索引变化。 |

### 实例方法

| 方法   | 类型                      | 说明                 |
| ------ | ------------------------- | -------------------- |
| `next` | `(step?: number) => void` | 前进或后退指定步数。 |
| `prev` | `() => void`              | 上一张。             |
| `jump` | `(index: number) => void` | 跳到指定索引。       |

### 插槽

| 插槽   | 参数                                                                             | 说明           |
| ------ | -------------------------------------------------------------------------------- | -------------- |
| `item` | `item: CarouselItem`<br>`index: number`<br>`active: boolean`<br>`clone: boolean` | 自定义轮播项。 |

### 类型定义

#### `CarouselItem`

轮播项：图片地址或带替代文本的对象。

```ts
string | { src: string; alt?: string }
```

#### `CarouselIndicators`

指示器形态。

```ts
'point' | 'number' | 'none';
```
