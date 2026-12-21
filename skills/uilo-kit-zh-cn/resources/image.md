---
name: uilo-kit-zh-cn-image
description: "带占位与失败回退的图片组件，支持填充方式、原生懒加载、原生图片属性与点击预览事件（不内置查看器）。"
---
# UImage 图片

- 包：`@uilo/kit-image`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/image
- 分类：数据

带占位与失败回退的图片组件，支持填充方式、原生懒加载、原生图片属性与点击预览事件（不内置查看器）。

## 安装

```bash
pnpm add @uilo/kit-image
```

## 使用

```ts
import { UImage } from '@uilo/kit-image';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UImage } from '@uilo/kit-image';

const scene = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320">` +
    `<defs>` +
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="#1E3A8A"/><stop offset="0.58" stop-color="#60A5FA"/><stop offset="1" stop-color="#FDE68A"/>` +
    `</linearGradient>` +
    `</defs>` +
    `<rect width="480" height="320" fill="url(#sky)"/>` +
    `<circle cx="368" cy="88" r="44" fill="#FFF7ED" opacity="0.92"/>` +
    `<path d="M0 238 112 122 214 238Z" fill="#0F766E"/>` +
    `<path d="M136 238 274 96 418 238Z" fill="#115E59"/>` +
    `<rect y="238" width="480" height="82" fill="#134E4A"/>` +
    `<ellipse cx="108" cy="284" rx="94" ry="12" fill="#5EEAD4" opacity="0.32"/>` +
    `<ellipse cx="356" cy="298" rx="124" ry="10" fill="#5EEAD4" opacity="0.2"/>` +
    `</svg>`,
)}`;

const aurora = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="400" viewBox="0 0 320 400">` +
    `<defs>` +
    `<linearGradient id="night" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="#0B1120"/><stop offset="0.6" stop-color="#1E3A8A"/><stop offset="1" stop-color="#A5B4FC"/>` +
    `</linearGradient>` +
    `<linearGradient id="aurora" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="#5EEAD4" stop-opacity="0.85"/><stop offset="1" stop-color="#C084FC" stop-opacity="0"/>` +
    `</linearGradient>` +
    `</defs>` +
    `<rect width="320" height="400" fill="url(#night)"/>` +
    `<path d="M-40 168c84-66 150 26 220-22s150-18 190 16v64c-74-28-124-50-196-8s-148 12-214-10Z" fill="url(#aurora)"/>` +
    `<circle cx="58" cy="64" r="3" fill="#F8FAFC" opacity="0.9"/>` +
    `<circle cx="246" cy="46" r="2" fill="#F8FAFC" opacity="0.7"/>` +
    `<circle cx="198" cy="112" r="2" fill="#F8FAFC" opacity="0.6"/>` +
    `<path d="M0 330 96 244 178 330Z" fill="#0F766E"/>` +
    `<path d="M138 330 250 218 338 330Z" fill="#134E4A"/>` +
    `<rect y="330" width="320" height="70" fill="#0F172A"/>` +
    `</svg>`,
)}`;

const blur = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="84" viewBox="0 0 64 84">` +
    `<defs><linearGradient id="blur" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="#1E3A8A"/><stop offset="1" stop-color="#A5B4FC"/>` +
    `</linearGradient></defs>` +
    `<rect width="64" height="84" fill="url(#blur)"/>` +
    `<circle cx="48" cy="24" r="14" fill="#FEF3C7" opacity="0.8"/>` +
    `<path d="M0 70 24 44 46 70Z" fill="#0F766E" opacity="0.8"/>` +
    `</svg>`,
)}`;
</script>

<template>
  <div class="demo-images">
    <section class="demo-item">
      <h3 class="demo-item__title">基础图片</h3>
      <UImage
        :src="scene"
        alt="日落时分的山谷"
        fit="cover"
        :width="240"
        :height="150"
        decoding="async"
        fetch-priority="high"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">原生懒加载</h3>
      <UImage
        :src="aurora"
        alt="极光下的雪山"
        fit="cover"
        :width="120"
        :height="150"
        lazy
        :placeholder="blur"
      />
    </section>
  </div>
</template>

<style scoped>
.demo-images {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-4);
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

### 填充方式

```vue
<script setup lang="ts">
import { UImage } from '@uilo/kit-image';

const art = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="160" viewBox="0 0 320 160">` +
    `<defs>` +
    `<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="#1D4ED8"/><stop offset="1" stop-color="#0EA5E9"/>` +
    `</linearGradient>` +
    `</defs>` +
    `<rect width="320" height="160" fill="url(#bg)"/>` +
    `<rect x="10" y="10" width="300" height="140" fill="none" stroke="#F8FAFC" stroke-width="6" opacity="0.75"/>` +
    `<circle cx="28" cy="28" r="14" fill="#FDE68A"/>` +
    `<circle cx="292" cy="132" r="18" fill="#F472B6"/>` +
    `<path d="M0 160 84 64 168 160Z" fill="#0F766E"/>` +
    `<path d="M176 160 244 84 320 160Z" fill="#134E4A"/>` +
    `</svg>`,
)}`;
</script>

<template>
  <div class="demo-grid">
    <section class="demo-item">
      <h3 class="demo-item__title">cover 裁切填充</h3>
      <UImage :src="art" alt="蓝色框线的山谷" fit="cover" :width="148" :height="96" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">contain 完整显示</h3>
      <UImage :src="art" alt="蓝色框线的山谷" fit="contain" :width="148" :height="96" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">fill 拉伸填充</h3>
      <UImage :src="art" alt="蓝色框线的山谷" fit="fill" :width="148" :height="96" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">none 原始尺寸</h3>
      <UImage :src="art" alt="蓝色框线的山谷" fit="none" :width="148" :height="96" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">scale-down 按需缩小</h3>
      <UImage :src="art" alt="蓝色框线的山谷" fit="scale-down" :width="148" :height="96" />
    </section>
  </div>
</template>

<style scoped>
.demo-grid {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-4);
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

### 占位内容

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { onBeforeUnmount, onMounted, ref } from 'vue';

import { UImage } from '@uilo/kit-image';

const art = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320">` +
    `<defs>` +
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="#0F172A"/><stop offset="0.6" stop-color="#6366F1"/><stop offset="1" stop-color="#FBCFE8"/>` +
    `</linearGradient>` +
    `</defs>` +
    `<rect width="480" height="320" fill="url(#sky)"/>` +
    `<circle cx="362" cy="82" r="38" fill="#FEF3C7" opacity="0.9"/>` +
    `<path d="M0 246 118 138 228 246Z" fill="#0F766E"/>` +
    `<path d="M144 246 286 118 432 246Z" fill="#134E4A"/>` +
    `<rect y="246" width="480" height="74" fill="#0B1120"/>` +
    `<ellipse cx="120" cy="288" rx="90" ry="10" fill="#5EEAD4" opacity="0.25"/>` +
    `</svg>`,
)}`;

const blur = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="32" viewBox="0 0 48 32">` +
    `<defs><linearGradient id="blur" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="#0F172A"/><stop offset="1" stop-color="#818CF8"/>` +
    `</linearGradient></defs>` +
    `<rect width="48" height="32" fill="url(#blur)"/>` +
    `<circle cx="38" cy="9" r="6" fill="#FEF3C7" opacity="0.7"/>` +
    `<path d="M0 27 14 15 28 27Z" fill="#0F766E" opacity="0.8"/>` +
    `</svg>`,
)}`;

const source = ref('');
let timer: ReturnType<typeof setTimeout> | undefined;

const reload = (): void => {
  source.value = '';
  if (timer) clearTimeout(timer);
  // 演示延迟，便于观察占位与加载完成状态。
  timer = setTimeout(() => {
    source.value = art;
    timer = undefined;
  }, 1600);
};

onMounted(reload);
onBeforeUnmount(() => {
  if (timer) clearTimeout(timer);
});
</script>

<template>
  <div class="demo-images">
    <div class="demo-toolbar">
      <UButton :loading="!source" @click="reload">重新加载</UButton>
    </div>
    <section class="demo-item">
      <h3 class="demo-item__title">占位图</h3>
      <UImage
        :src="source"
        alt="夜色中的山谷"
        :width="240"
        :height="150"
        lazy
        :placeholder="blur"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义占位</h3>
      <UImage :src="source" alt="夜色中的山谷" :width="240" :height="150" lazy>
        <template #placeholder>
          <span class="demo-placeholder">
            <span class="demo-skeleton" aria-hidden="true" />
            加载中…
          </span>
        </template>
      </UImage>
    </section>
  </div>
</template>

<style scoped>
.demo-images {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-4);
}

.demo-toolbar {
  flex: 1 1 100%;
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

.demo-placeholder {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
}

.demo-skeleton {
  width: var(--uilo-size-32);
  height: var(--uilo-size-32);
  background: var(--uilo-color-action-subtle);
  border-radius: var(--uilo-radius-full);
  animation: demo-pulse 1.2s ease-in-out infinite;
}

@keyframes demo-pulse {
  0%,
  100% {
    opacity: 0.45;
    transform: scale(0.92);
  }

  50% {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .demo-skeleton {
    animation: none;
  }
}
</style>
```

### 错误回退

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UImage } from '@uilo/kit-image';

const fallback = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160" viewBox="0 0 240 160">` +
    `<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="#FEE2E2"/><stop offset="1" stop-color="#FECACA"/>` +
    `</linearGradient></defs>` +
    `<rect width="240" height="160" fill="url(#bg)"/>` +
    `<rect x="12" y="12" width="216" height="136" rx="12" fill="none" stroke="#FCA5A5" stroke-width="2" stroke-dasharray="8 6"/>` +
    `<circle cx="204" cy="38" r="18" fill="#F87171"/>` +
    `<rect x="202" y="28" width="4" height="12" rx="2" fill="#FFF1F2"/>` +
    `<circle cx="204" cy="48" r="2.5" fill="#FFF1F2"/>` +
    `</svg>`,
)}`;

const errors = ref(0);
</script>

<template>
  <div class="demo-images">
    <section class="demo-item">
      <h3 class="demo-item__title">默认回退</h3>
      <UImage
        src="/missing-image.png"
        alt="加载失败的封面"
        :width="200"
        :height="120"
        @error="errors += 1"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">回退图片</h3>
      <UImage
        src="/missing-image.png"
        alt="加载失败的封面"
        :width="200"
        :height="120"
        :error="fallback"
        @error="errors += 1"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义回退</h3>
      <UImage
        src="/missing-image.png"
        alt="加载失败的封面"
        :width="200"
        :height="120"
        @error="errors += 1"
      >
        <template #error>
          <span class="demo-error">
            <span class="demo-error__icon" aria-hidden="true">!</span>
            无法加载图片
          </span>
        </template>
      </UImage>
    </section>
  </div>
  <p class="demo-count">错误事件：{{ errors }}</p>
</template>

<style scoped>
.demo-images {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-4);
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

.demo-error {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
}

.demo-error__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-18);
  height: var(--uilo-size-18);
  color: var(--uilo-color-action-primary-fg);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-semibold);
  background: var(--uilo-color-state-danger);
  border-radius: var(--uilo-radius-full);
}

.demo-count {
  margin: var(--uilo-space-3) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 点击预览

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UImage } from '@uilo/kit-image';

const cover = (from: string, to: string, accent: string, label: string): string =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320">` +
      `<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/>` +
      `</linearGradient></defs>` +
      `<rect width="480" height="320" fill="url(#bg)"/>` +
      `<circle cx="372" cy="74" r="46" fill="${accent}" opacity="0.85"/>` +
      `<path d="M0 250 128 132 248 250Z" fill="#0F766E" opacity="0.9"/>` +
      `<path d="M148 250 286 108 432 250Z" fill="#083344" opacity="0.75"/>` +
      `<rect y="250" width="480" height="70" fill="#0B1120"/>` +
      `<text x="48" y="112" fill="#F8FAFC" font-family="system-ui,sans-serif" font-size="64" font-weight="700">${label}</text>` +
      `</svg>`,
  )}`;

const images = [
  { src: cover('#1D4ED8', '#22D3EE', '#FDE68A', '01'), alt: '山谷日出' },
  { src: cover('#7C3AED', '#F472B6', '#FEF3C7', '02'), alt: '紫色晚霞' },
  { src: cover('#0F766E', '#84CC16', '#FDE68A', '03'), alt: '森林湖泊' },
];
const loaded = ref(0);
const previews = ref(0);
</script>

<template>
  <div class="demo-images">
    <UImage
      v-for="image in images"
      :key="image.alt"
      :src="image.src"
      :alt="image.alt"
      :width="148"
      :height="100"
      preview
      @load="loaded += 1"
      @preview="previews += 1"
    />
  </div>
  <p class="demo-count">加载 {{ loaded }} 次 · 预览 {{ previews }} 次</p>
</template>

<style scoped>
.demo-images {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo-count {
  margin: var(--uilo-space-3) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性              | 类型                                     | 默认值    | 说明                                           |
| ----------------- | ---------------------------------------- | --------- | ---------------------------------------------- |
| `src`             | `string`                                 | `—`       | 图片地址。                                     |
| `srcset?`         | `string`                                 | `—`       | 响应式图片候选集。                             |
| `sizes?`          | `string`                                 | `—`       | 响应式图片尺寸提示。                           |
| `loading?`        | `'eager' \| 'lazy'`                      | `—`       | 原生 loading；优先于 lazy。                    |
| `decoding?`       | `'async' \| 'sync' \| 'auto'`            | `—`       | 原生 decoding。                                |
| `fetchPriority?`  | `'high' \| 'low' \| 'auto'`              | `—`       | 原生 fetchpriority。                           |
| `crossOrigin?`    | `'anonymous' \| 'use-credentials' \| ''` | `—`       | 图片跨域策略。                                 |
| `referrerPolicy?` | `ImageReferrerPolicy`                    | `—`       | 原生 referrerpolicy。                          |
| `draggable?`      | `boolean`                                | `true`    | 是否允许拖拽图片。                             |
| `alt?`            | `string`                                 | `—`       | 替代文本；为空时视为装饰图。                   |
| `fit?`            | `ImageFit`                               | `'cover'` | 填充方式。                                     |
| `lazy?`           | `boolean`                                | `false`   | 是否使用原生懒加载。                           |
| `placeholder?`    | `string`                                 | `—`       | 占位图地址。                                   |
| `error?`          | `string`                                 | `—`       | 加载失败时展示的图片地址。                     |
| `preview?`        | `boolean`                                | `false`   | 是否可点击预览；点击只发出事件，不内置查看器。 |
| `width?`          | `number \| string`                       | `—`       | 宽度。                                         |
| `height?`         | `number \| string`                       | `—`       | 高度。                                         |

### 事件

| 事件      | 参数             | 说明           |
| --------- | ---------------- | -------------- |
| `load`    | `[event: Event]` | 图片加载完成。 |
| `error`   | `[event: Event]` | 图片加载失败。 |
| `preview` | `[]`             | 请求预览。     |

### 插槽

| 插槽          | 参数 | 说明             |
| ------------- | ---- | ---------------- |
| `placeholder` | —    | 自定义占位内容。 |
| `error`       | —    | 自定义失败内容。 |

### 类型定义

#### `ImageReferrerPolicy`

原生 referrerpolicy 取值。

```ts
| 'no-referrer'
  | 'no-referrer-when-downgrade'
  | 'origin'
  | 'origin-when-cross-origin'
  | 'same-origin'
  | 'strict-origin'
  | 'strict-origin-when-cross-origin'
  | 'unsafe-url'
  | ''
```

#### `ImageFit`

图片填充方式。

```ts
'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
```
