---
name: uilo-kit-carousel
description: "Image carousel with autoplay, loop, indicators, arrows, hover pause and keyboard navigation; respects reduced motion."
---
# UCarousel Carousel

- Package: `@uilo/kit-carousel`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/carousel
- Category: Data

Image carousel with autoplay, loop, indicators, arrows, hover pause and keyboard navigation; respects reduced motion.

## Install

```bash
pnpm add @uilo/kit-carousel
```

## Usage

```ts
import { UCarousel } from '@uilo/kit-carousel';
```

## Examples

### Loop and autoplay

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
      <h3 class="demo-item__title">Infinite loop</h3>
      <div class="demo-carousel">
        <UCarousel
          :items="items"
          autoplay
          :interval="2500"
          arrows
          indicators="number"
          :pause-on-hover="true"
          label="Featured images"
          prev-label="Previous slide"
          next-label="Next slide"
        />
      </div>
      <p class="demo-note">
        Wraps seamlessly through cloned slides; drag to switch, hover pauses autoplay.
      </p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Loop off</h3>
      <div class="demo-carousel">
        <UCarousel
          :items="items"
          :loop="false"
          arrows
          indicators="point"
          label="Non-looping images"
          prev-label="Previous slide"
          next-label="Next slide"
        />
      </div>
      <p class="demo-note">Stops at the edges and renders no cloned slides.</p>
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

### Autoplay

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
      <h3 class="demo-item__title">Autoplay (pause on hover)</h3>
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
      <p class="demo-note">Switches every 2 seconds; hovering pauses and leaving resumes.</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Keep playing on hover</h3>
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
      <p class="demo-note">With pause-on-hover disabled, hovering keeps autoplay running.</p>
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

### Peek and scale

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
      <h3 class="demo-item__title">Reveal neighbours</h3>
      <div class="peek-carousel">
        <UCarousel :items="items" :peek="12" arrows indicators="number" />
      </div>
      <p class="demo-note">Shows 12% of the previous and next slides.</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Scaled neighbours</h3>
      <div class="peek-carousel">
        <UCarousel :items="items" :peek="12" :scale="0.86" arrows indicators="point" />
      </div>
      <p class="demo-note">Inactive slides shrink to 86% to emphasise the current one.</p>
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

### Vertical carousel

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
          <strong>Notice {{ index + 1 }}</strong>
          <span>Vertical carousels fit announcements, campaigns and feeds; drag up or down.</span>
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

### Custom slides (live cards)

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
  { src: cover('#4F7CFF', '#8B5CF6'), alt: 'Live cover one' },
  { src: cover('#0EA5E9', '#22C55E'), alt: 'Live cover two' },
  { src: cover('#F59E0B', '#F43F5E'), alt: 'Live cover three' },
];
const titles = ['Desktop launch', 'Plugin workshop', 'Launcher release notes'];
const metas = ['124k watching', '32k watching', '18k watching'];
</script>

<template>
  <div class="carousel-slot">
    <UCarousel :items="items" arrows indicators="number">
      <template #item="{ item, index }">
        <div class="live-slide">
          <UImage class="live-slide__media" :src="item.src" :alt="item.alt" fit="cover" />
          <div class="live-slide__overlay">
            <span class="live-slide__badge">Live</span>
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

### Props

| Prop            | Type                 | Default            | Description                                                         |
| --------------- | -------------------- | ------------------ | ------------------------------------------------------------------- |
| `items`         | `CarouselItem[]`     | `—`                | Carousel items.                                                     |
| `index?`        | `number`             | `—`                | Current index.                                                      |
| `autoplay?`     | `boolean`            | `false`            | Whether to autoplay.                                                |
| `interval?`     | `number`             | `3000`             | Autoplay interval in milliseconds.                                  |
| `loop?`         | `boolean`            | `true`             | Whether to loop.                                                    |
| `vertical?`     | `boolean`            | `false`            | Whether to slide vertically; vertical mode requires a sized parent. |
| `duration?`     | `number`             | `300`              | Transition duration in milliseconds.                                |
| `touchable?`    | `boolean`            | `true`             | Whether dragging switches slides.                                   |
| `peek?`         | `number`             | `0`                | Percentage of neighbouring slides to reveal on both sides (0–40).   |
| `scale?`        | `number`             | `1`                | Scale of inactive slides (0.5–1).                                   |
| `indicators?`   | `CarouselIndicators` | `'point'`          | Indicator type.                                                     |
| `arrows?`       | `boolean`            | `false`            | Whether to show arrows.                                             |
| `pauseOnHover?` | `boolean`            | `true`             | Whether hovering pauses autoplay.                                   |
| `label?`        | `string`             | `''`               | Accessible name for the carousel region.                            |
| `prevLabel?`    | `string`             | `'Previous slide'` | Accessible name for the previous button.                            |
| `nextLabel?`    | `string`             | `'Next slide'`     | Accessible name for the next button.                                |

### Events

| Event          | Payload           | Description                     |
| -------------- | ----------------- | ------------------------------- |
| `update:index` | `[index: number]` | Emitted when the index changes. |
| `change`       | `[index: number]` | Emitted when the index changes. |

### Exposed API

| Method | Type                      | Description                         |
| ------ | ------------------------- | ----------------------------------- |
| `next` | `(step?: number) => void` | Move by the given number of slides. |
| `prev` | `() => void`              | Go to the previous slide.           |
| `jump` | `(index: number) => void` | Jump to a specific index.           |

### Slots

| Slot   | Payload                                                                          | Description  |
| ------ | -------------------------------------------------------------------------------- | ------------ |
| `item` | `item: CarouselItem`<br>`index: number`<br>`active: boolean`<br>`clone: boolean` | Custom item. |

### Type definitions

#### `CarouselItem`

Carousel item: a URL or an object with alt text.

```ts
string | { src: string; alt?: string }
```

#### `CarouselIndicators`

Indicator type.

```ts
'point' | 'number' | 'none';
```
