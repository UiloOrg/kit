---
name: uilo-kit-skeleton
description: "Placeholder skeleton while loading. Use the `@uilo/cli-skeleton` CLI plugin to generate shapes from a real page."
---
# USkeleton Skeleton

- Package: `@uilo/kit-skeleton`
- Since: 0.1.0
- Docs: https://uiloorg.github.io/kit/components/skeleton
- Category: Feedback

Placeholder skeleton while loading. Use the `@uilo/cli-skeleton` CLI plugin to generate shapes from a real page.

## Install

```bash
pnpm add @uilo/kit-skeleton
```

## Usage

```ts
import { USkeleton } from '@uilo/kit-skeleton';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { USkeleton } from '@uilo/kit-skeleton';
</script>

<template>
  <USkeleton :rows="3" />
</template>
```

### Static skeleton

```vue
<script setup lang="ts">
import { USkeleton } from '@uilo/kit-skeleton';
</script>

<template>
  <USkeleton :rows="2" :animated="false" :width="'min(640px, 100%)'" :height="16" />
</template>
```

### Generated shapes

```vue
<script setup lang="ts">
import { USkeleton, type SkeletonShape } from '@uilo/kit-skeleton';

const shapes: SkeletonShape[] = [
  { type: 'circle', x: 0, y: 0, width: 48, height: 48 },
  { type: 'text', x: 64, y: 6, width: 180, height: 18 },
  { type: 'text', x: 64, y: 32, width: 120, height: 12 },
  { type: 'rect', x: 0, y: 64, width: 240, height: 96, radius: 8 },
];
</script>

<template>
  <div class="wide">
    <USkeleton :shapes="shapes" :fullscreen="false" />
  </div>
</template>

<style scoped>
.wide {
  width: 100%;
}
</style>
```

### Article page skeleton

```vue
<script setup lang="ts">
import { onMounted, ref } from 'vue';

import { USkeleton, type SkeletonShape } from '@uilo/kit-skeleton';

const artwork = (from: string, to: string): string =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="640" height="360" fill="url(#g)"/><circle cx="150" cy="110" r="70" fill="rgba(255,255,255,0.22)"/><path d="M0 300 170 190 320 260 470 150 640 230V360H0Z" fill="rgba(255,255,255,0.18)"/></svg>`,
  )}`;

const avatar = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="#cbd5e1"/><circle cx="48" cy="36" r="19" fill="#94a3b8"/><path d="M16 96c4-21 17-31 32-31s28 10 32 31Z" fill="#94a3b8"/></svg>',
)}`;

const cover = artwork('#4f46e5', '#06b6d4');
const figure = artwork('#0ea5e9', '#14b8a6');
const cardOne = artwork('#8b5cf6', '#ec4899');
const cardTwo = artwork('#f59e0b', '#ef4444');
const cardThree = artwork('#10b981', '#3b82f6');
const thumbOne = artwork('#6366f1', '#a855f7');
const thumbTwo = artwork('#0ea5e9', '#22d3ee');
const thumbThree = artwork('#f97316', '#facc15');

const sourceRef = ref<HTMLDetailsElement>();

onMounted(() => {
  if (new URLSearchParams(window.location.search).has('skeleton-source')) {
    sourceRef.value?.setAttribute('open', '');
  }
});

const pageShapes: SkeletonShape[] = [
  { type: 'rect', x: 512.48, y: 17, width: 50.52, height: 29.19, radius: 14.59 },
  { type: 'text', x: 17, y: 17.59, width: 28, height: 28, radius: 8 },
  { type: 'text', x: 53, y: 20.39, width: 80.41, height: 22.39, radius: 0 },
  { type: 'text', x: 149.41, y: 22, width: 24.52, height: 19.19, radius: 0 },
  { type: 'text', x: 185.92, y: 22, width: 24.52, height: 19.19, radius: 0 },
  { type: 'text', x: 222.44, y: 22, width: 24.52, height: 19.19, radius: 0 },
  { type: 'text', x: 17, y: 71.19, width: 24.52, height: 19.19, radius: 0 },
  { type: 'text', x: 49.52, y: 71.19, width: 3.66, height: 19.19, radius: 0 },
  { type: 'text', x: 61.17, y: 71.19, width: 24.52, height: 19.19, radius: 0 },
  { type: 'text', x: 93.69, y: 71.19, width: 3.66, height: 19.19, radius: 0 },
  { type: 'text', x: 105.34, y: 71.19, width: 49.02, height: 19.19, radius: 0 },
  { type: 'text', x: 17, y: 102.38, width: 99.83, height: 23.19, radius: 11.59 },
  { type: 'text', x: 17, y: 137.56, width: 420, height: 33.59, radius: 0 },
  { type: 'text', x: 17, y: 183.16, width: 546, height: 28, radius: 0 },
  { type: 'text', x: 65, y: 223.16, width: 178.02, height: 20.8, radius: 0 },
  { type: 'circle', x: 17, y: 226.14, width: 36, height: 36 },
  { type: 'rect', x: 453.97, y: 229.55, width: 50.52, height: 29.19, radius: 14.59 },
  { type: 'rect', x: 512.48, y: 229.55, width: 50.52, height: 29.19, radius: 14.59 },
  { type: 'text', x: 65, y: 245.95, width: 178.02, height: 19.19, radius: 0 },
  { type: 'rect', x: 17, y: 277.14, width: 546, height: 220, radius: 10 },
  { type: 'text', x: 17, y: 521.14, width: 350, height: 84, rows: 3, gap: 14 },
  { type: 'circle', x: 396, y: 534.14, width: 44, height: 44 },
  { type: 'text', x: 396, y: 586.14, width: 154, height: 22.39, radius: 0 },
  { type: 'text', x: 396, y: 616.53, width: 154, height: 19.19, radius: 0 },
  { type: 'text', x: 17, y: 625.14, width: 350, height: 57, rows: 2, gap: 14 },
  { type: 'text', x: 396, y: 643.72, width: 154, height: 56, rows: 2, gap: 16 },
  { type: 'text', x: 17, y: 694.14, width: 350, height: 84, rows: 3, gap: 14 },
  { type: 'text', x: 396, y: 716.72, width: 24.52, height: 20.8, radius: 0 },
  { type: 'text', x: 432.52, y: 716.72, width: 24.52, height: 20.8, radius: 0 },
  { type: 'text', x: 469.03, y: 716.72, width: 25.69, height: 20.8, radius: 0 },
  { type: 'text', x: 396, y: 739.52, width: 24.52, height: 19.19, radius: 0 },
  { type: 'text', x: 432.52, y: 739.52, width: 24.52, height: 19.19, radius: 0 },
  { type: 'text', x: 469.03, y: 739.52, width: 25.69, height: 19.19, radius: 0 },
  { type: 'rect', x: 396, y: 775.7, width: 154, height: 29.19, radius: 14.59 },
  { type: 'text', x: 17, y: 790.14, width: 350, height: 65.59, rows: 3, gap: 7.8 },
  { type: 'text', x: 396, y: 842.89, width: 154, height: 28, radius: 0 },
  { type: 'text', x: 17, y: 875.73, width: 350, height: 57, rows: 2, gap: 14 },
  { type: 'text', x: 396, y: 878.89, width: 65.02, height: 23.19, radius: 11.59 },
  { type: 'text', x: 465.02, y: 878.89, width: 40.52, height: 23.19, radius: 11.59 },
  { type: 'text', x: 396, y: 906.08, width: 65.02, height: 23.19, radius: 11.59 },
  { type: 'text', x: 465.02, y: 906.08, width: 40.52, height: 23.19, radius: 11.59 },
  { type: 'text', x: 17, y: 944.73, width: 350, height: 84, rows: 3, gap: 14 },
  { type: 'text', x: 396, y: 967.27, width: 154, height: 28, radius: 0 },
  { type: 'text', x: 448, y: 1011.27, width: 102, height: 38.38, rows: 2, gap: 7.2 },
  { type: 'rect', x: 396, y: 1019.05, width: 44, height: 44, radius: 6 },
  { type: 'rect', x: 17, y: 1040.73, width: 350, height: 180, radius: 8 },
  { type: 'text', x: 448, y: 1051.64, width: 102, height: 19.19, radius: 0 },
  { type: 'text', x: 448, y: 1078.83, width: 102, height: 38.38, rows: 2, gap: 7.2 },
  { type: 'rect', x: 396, y: 1086.61, width: 44, height: 44, radius: 6 },
  { type: 'text', x: 448, y: 1119.2, width: 102, height: 19.19, radius: 0 },
  { type: 'text', x: 448, y: 1146.39, width: 102, height: 38.38, rows: 2, gap: 7.2 },
  { type: 'rect', x: 396, y: 1154.17, width: 44, height: 44, radius: 6 },
  { type: 'text', x: 448, y: 1186.77, width: 102, height: 19.19, radius: 0 },
  { type: 'text', x: 17, y: 1228.73, width: 350, height: 19.19, radius: 0 },
  { type: 'text', x: 17, y: 1267.92, width: 350, height: 28, radius: 0 },
  { type: 'text', x: 33, y: 1307.92, width: 334, height: 22.39, radius: 0 },
  { type: 'text', x: 33, y: 1338.31, width: 334, height: 22.39, radius: 0 },
  { type: 'text', x: 33, y: 1368.7, width: 334, height: 22.39, radius: 0 },
  { type: 'text', x: 33, y: 1399.09, width: 334, height: 22.39, radius: 0 },
  { type: 'text', x: 17, y: 1433.48, width: 350, height: 84, rows: 3, gap: 14 },
  { type: 'text', x: 30, y: 1544.48, width: 195.08, height: 90.75, rows: 5, gap: 7.2 },
  { type: 'text', x: 18, y: 1664.92, width: 44.56, height: 39.39, rows: 2, gap: 8.4 },
  { type: 'text', x: 62.56, y: 1664.92, width: 73.13, height: 39.39, rows: 2, gap: 8.4 },
  { type: 'text', x: 135.69, y: 1664.92, width: 58.84, height: 39.39, rows: 2, gap: 8.4 },
  { type: 'text', x: 18, y: 1704.31, width: 44.56, height: 39.39, rows: 2, gap: 8.4 },
  { type: 'text', x: 62.56, y: 1704.31, width: 73.13, height: 39.39, rows: 2, gap: 8.4 },
  { type: 'text', x: 135.69, y: 1704.31, width: 58.84, height: 39.39, rows: 2, gap: 8.4 },
  { type: 'text', x: 18, y: 1743.7, width: 44.56, height: 39.39, rows: 2, gap: 8.4 },
  { type: 'text', x: 62.56, y: 1743.7, width: 73.13, height: 39.39, rows: 2, gap: 8.4 },
  { type: 'text', x: 135.69, y: 1743.7, width: 58.84, height: 39.39, rows: 2, gap: 8.4 },
  { type: 'text', x: 18, y: 1783.09, width: 44.56, height: 38.89, rows: 2, gap: 8.4 },
  { type: 'text', x: 62.56, y: 1783.09, width: 73.13, height: 38.89, rows: 2, gap: 8.4 },
  { type: 'text', x: 135.69, y: 1783.09, width: 58.84, height: 38.89, rows: 2, gap: 8.4 },
  { type: 'text', x: 17, y: 1854.98, width: 83.66, height: 57, rows: 2, gap: 14 },
  { type: 'text', x: 513.98, y: 1873.89, width: 49.02, height: 19.19, radius: 0 },
  { type: 'rect', x: 26, y: 1932.98, width: 156, height: 88, radius: 6 },
  { type: 'rect', x: 212, y: 1932.98, width: 156, height: 88, radius: 6 },
  { type: 'rect', x: 398, y: 1932.98, width: 156, height: 88, radius: 6 },
  { type: 'text', x: 26, y: 2028.98, width: 156, height: 35.09, rows: 2, gap: 4.55 },
  { type: 'text', x: 212, y: 2028.98, width: 156, height: 17.55, radius: 0 },
  { type: 'text', x: 398, y: 2028.98, width: 156, height: 17.55, radius: 0 },
  { type: 'text', x: 212, y: 2054.53, width: 156, height: 56, rows: 2, gap: 16 },
  { type: 'text', x: 398, y: 2054.53, width: 156, height: 56, rows: 2, gap: 16 },
  { type: 'text', x: 26, y: 2072.08, width: 156, height: 56, rows: 2, gap: 16 },
  { type: 'circle', x: 212, y: 2118.53, width: 20, height: 20 },
  { type: 'circle', x: 398, y: 2118.53, width: 20, height: 20 },
  { type: 'text', x: 236, y: 2118.94, width: 95.81, height: 19.19, radius: 0 },
  { type: 'text', x: 422, y: 2118.94, width: 95.67, height: 19.19, radius: 0 },
  { type: 'circle', x: 26, y: 2136.08, width: 20, height: 20 },
  { type: 'text', x: 50, y: 2136.48, width: 93.39, height: 19.19, radius: 0 },
  { type: 'text', x: 17, y: 2197.08, width: 546, height: 57, rows: 2, gap: 14 },
  { type: 'rect', x: 17, y: 2266.08, width: 546, height: 80.39, radius: 8 },
  { type: 'rect', x: 17, y: 2354.47, width: 479.48, height: 30.8, radius: 8 },
  { type: 'rect', x: 504.48, y: 2354.47, width: 58.52, height: 30.8, radius: 8 },
  { type: 'circle', x: 17, y: 2410.27, width: 28, height: 28 },
  { type: 'text', x: 53, y: 2410.27, width: 306.31, height: 20.8, radius: 0 },
  { type: 'text', x: 53, y: 2433.06, width: 306.31, height: 28, radius: 0 },
  { type: 'text', x: 53, y: 2463.06, width: 306.31, height: 19.19, radius: 0 },
  { type: 'circle', x: 17, y: 2507.25, width: 28, height: 28 },
  { type: 'text', x: 53, y: 2507.25, width: 269.55, height: 20.8, radius: 0 },
  { type: 'text', x: 53, y: 2530.05, width: 269.55, height: 28, radius: 0 },
  { type: 'text', x: 53, y: 2560.05, width: 269.55, height: 19.19, radius: 0 },
  { type: 'text', x: 17, y: 2624.23, width: 114.38, height: 19.19, radius: 0 },
  { type: 'text', x: 465.45, y: 2624.23, width: 24.52, height: 19.19, radius: 0 },
  { type: 'text', x: 501.97, y: 2624.23, width: 24.52, height: 19.19, radius: 0 },
  { type: 'text', x: 538.48, y: 2624.23, width: 24.52, height: 19.19, radius: 0 },
];
</script>

<template>
  <div class="page-demo">
    <div class="page-demo__note">
      <div class="page-demo__note-head">
        <span class="page-demo__note-badge">Solution</span>
        <span class="page-demo__note-title">Page-level skeleton</span>
      </div>
      <p class="page-demo__note-text">
        Generated by
        <a
          class="page-demo__note-link"
          href="https://github.com/UiloOrg/cli-skeleton"
          target="_blank"
          rel="noreferrer"
          >@uilo/cli-skeleton</a
        >
        from the original page below. Shapes keep the full page; the display is clipped at 100vh by
        default.
      </p>
    </div>
    <div class="page-demo__stage">
      <USkeleton :shapes="pageShapes" />
    </div>
    <details ref="sourceRef" class="page-demo__source">
      <summary class="page-demo__summary">View original page</summary>
      <div class="page-demo__viewport">
        <div class="page-source">
          <header class="page-source__nav">
            <div class="page-source__brand">
              <span class="page-source__logo">U</span>
              <span class="page-source__brand-name">Uilo Journal</span>
            </div>
            <nav class="page-source__links">
              <a>Design</a>
              <a>Engineering</a>
              <a>Product</a>
            </nav>
            <button type="button" class="page-source__subscribe">Subscribe</button>
          </header>

          <div class="page-source__crumbs">
            <a>Home</a>
            <span>/</span>
            <a>Design</a>
            <span>/</span>
            <span>Interface systems</span>
          </div>

          <section class="page-source__hero">
            <span class="page-source__eyebrow">Series · Interface systems</span>
            <h1>Building an interface system that can evolve</h1>
            <p class="page-source__lead">
              From design tokens to component boundaries, lay out interface infrastructure a team
              can maintain and extend over time.
            </p>
            <div class="page-source__meta">
              <img class="page-source__avatar" :src="avatar" alt="" />
              <div class="page-source__byline">
                <strong>Lin Yi</strong>
                <span>November 19, 2026 · 8 min read</span>
              </div>
              <div class="page-source__meta-actions">
                <button type="button">Save</button>
                <button type="button">Share</button>
              </div>
            </div>
            <img class="page-source__cover" :src="cover" alt="" />
          </section>

          <div class="page-source__columns">
            <article class="page-source__article">
              <p>
                A design system is not a static document. It is a collaboration loop that connects
                design intent, implementation details and usage feedback so every interface change
                can be reused and verified.
              </p>

              <h2>Start with design tokens</h2>
              <p>
                Color, spacing, radius and type are the smallest units of an interface. Turn these
                decisions into tokens first, and components and pages share a stable foundation.
              </p>
              <blockquote>
                Tokens express design intent, components constrain usage, and pages only compose
                capabilities that have already been verified.
              </blockquote>

              <h2>Boundaries between components and pages</h2>
              <p>
                Components should own interaction and accessibility, while pages own business
                orchestration. Keep requests, routing and domain state in the page layer.
              </p>
              <figure class="page-source__figure">
                <img :src="figure" alt="" />
                <figcaption>
                  Figure 1: responsibilities across foundation, components and pages.
                </figcaption>
              </figure>

              <h3>Implementation checklist</h3>
              <ul>
                <li>Unify the naming of color, spacing and type first.</li>
                <li>Add states, keyboard behavior and accessible names to every component.</li>
                <li>Turn page-level compositions into blocks instead of copying layouts.</li>
                <li>Verify long text, images and narrow screens with real content.</li>
              </ul>
              <p>
                Once the library covers common states, discussions shift from button sizes to
                whether the flow is clear. That is where an interface system starts to pay off.
              </p>

              <pre class="page-source__code"><code>const theme = createTheme({
  color: tokens.color,
  radius: tokens.radius,
  spacing: tokens.spacing,
});</code></pre>

              <table class="page-source__table">
                <thead>
                  <tr>
                    <th>Layer</th>
                    <th>Focus</th>
                    <th>Owner</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Tokens</td>
                    <td>Visual language</td>
                    <td>Design</td>
                  </tr>
                  <tr>
                    <td>Components</td>
                    <td>Interaction contract</td>
                    <td>Frontend</td>
                  </tr>
                  <tr>
                    <td>Pages</td>
                    <td>Business orchestration</td>
                    <td>Product</td>
                  </tr>
                </tbody>
              </table>
            </article>

            <aside class="page-source__aside">
              <section class="page-source__profile">
                <img class="page-source__profile-avatar" :src="avatar" alt="" />
                <strong class="page-source__profile-name">Lin Yi</strong>
                <span class="page-source__profile-role">Interface engineer</span>
                <p class="page-source__profile-bio">
                  Focused on design systems, component engineering and accessibility.
                </p>
                <div class="page-source__stats">
                  <div><strong>42</strong><span>Posts</span></div>
                  <div><strong>8</strong><span>Series</span></div>
                  <div><strong>1.2k</strong><span>Followers</span></div>
                </div>
                <button type="button" class="page-source__follow">Follow author</button>
              </section>

              <section class="page-source__tags">
                <h3>Tags</h3>
                <div class="page-source__tag-list">
                  <span>Design systems</span>
                  <span>Components</span>
                  <span>Accessibility</span>
                  <span>Frontend</span>
                </div>
              </section>

              <section class="page-source__related">
                <h3>Related reading</h3>
                <a class="page-source__related-item">
                  <img :src="thumbOne" alt="" />
                  <span class="page-source__related-text">
                    <strong>Unify themes with tokens</strong>
                    <span>6 min read</span>
                  </span>
                </a>
                <a class="page-source__related-item">
                  <img :src="thumbTwo" alt="" />
                  <span class="page-source__related-text">
                    <strong>A complete state checklist</strong>
                    <span>9 min read</span>
                  </span>
                </a>
                <a class="page-source__related-item">
                  <img :src="thumbThree" alt="" />
                  <span class="page-source__related-text">
                    <strong>Splitting page blocks</strong>
                    <span>5 min read</span>
                  </span>
                </a>
              </section>
            </aside>
          </div>

          <section class="page-source__more">
            <div class="page-source__section-head">
              <h2>More articles</h2>
              <a>View all</a>
            </div>
            <div class="page-source__cards">
              <article class="page-source__card">
                <img :src="cardOne" alt="" />
                <h3>Split designs into reusable blocks</h3>
                <p>Identify stable composition units from page structure.</p>
                <div class="page-source__card-meta">
                  <img :src="avatar" alt="" />
                  <span>Lin Yi · Nov 12</span>
                </div>
              </article>
              <article class="page-source__card">
                <img :src="cardTwo" alt="" />
                <h3>What component tests should cover</h3>
                <p>Build a minimal verification set for accessibility and interaction.</p>
                <div class="page-source__card-meta">
                  <img :src="avatar" alt="" />
                  <span>Zhou Ran · Nov 08</span>
                </div>
              </article>
              <article class="page-source__card">
                <img :src="cardThree" alt="" />
                <h3>Keep theme switching predictable</h3>
                <p>Tokens, layers and how to handle boundary cases.</p>
                <div class="page-source__card-meta">
                  <img :src="avatar" alt="" />
                  <span>Chen Mo · Nov 03</span>
                </div>
              </article>
            </div>
          </section>

          <section class="page-source__discussion">
            <h2>Discussion</h2>
            <div class="page-source__form">
              <textarea rows="3" placeholder="Write your thoughts"></textarea>
              <div class="page-source__form-actions">
                <input type="text" placeholder="Email address" />
                <button type="button">Post</button>
              </div>
            </div>
            <div class="page-source__comment">
              <img :src="avatar" alt="" />
              <div>
                <strong>Zhou Ran</strong>
                <p>The checklist is practical, especially verifying long text with real content.</p>
                <span>2 hours ago</span>
              </div>
            </div>
            <div class="page-source__comment">
              <img :src="avatar" alt="" />
              <div>
                <strong>Chen Mo</strong>
                <p>Hope to see the data flow contract between components and pages next.</p>
                <span>5 hours ago</span>
              </div>
            </div>
          </section>

          <footer class="page-source__footer">
            <span>© 2026 Uilo Journal</span>
            <div>
              <a>About</a>
              <a>Privacy</a>
              <a>Contact</a>
            </div>
          </footer>
        </div>
      </div>
    </details>
  </div>
</template>

<style scoped>
.page-demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
  overflow-x: auto;
}

.page-demo__note {
  display: grid;
  gap: var(--uilo-space-2);
  margin: 0;
  padding: var(--uilo-space-3) var(--uilo-space-4);
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-left: var(--uilo-size-3) solid var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-relaxed);
}

.page-demo__note-head {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
}

.page-demo__note-title {
  color: var(--uilo-color-text-primary);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-normal);
}

.page-demo__note-text {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  line-height: var(--uilo-line-height-relaxed);
}

.page-demo__note-badge {
  display: inline-flex;
  flex: none;
  align-items: center;
  padding: calc(var(--uilo-space-1) / 2) var(--uilo-space-2);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-semibold);
}

.page-demo__note-link {
  color: var(--uilo-color-action-primary);
  font-weight: var(--uilo-font-weight-semibold);
  text-decoration: underline;
}

.page-demo__stage,
.page-demo__source {
  width: min(100%, calc(580 * var(--uilo-unit)));
}

.page-demo__summary {
  width: fit-content;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  cursor: pointer;
}

.page-demo__viewport {
  width: min(100%, calc(580 * var(--uilo-unit)));
  margin-top: var(--uilo-space-3);
}

.page-source {
  padding: var(--uilo-space-4);
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-relaxed);
}

.page-source a {
  color: var(--uilo-color-action-primary);
  cursor: pointer;
}

.page-source h1,
.page-source h2,
.page-source h3,
.page-source p,
.page-source ul,
.page-source blockquote,
.page-source figure,
.page-source pre,
.page-source table {
  margin: 0;
}

.page-source__nav {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-4);
  padding-bottom: var(--uilo-space-3);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
}

.page-source__brand {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  font-weight: var(--uilo-font-weight-semibold);
}

.page-source__logo {
  display: inline-flex;
  width: var(--uilo-size-28);
  height: var(--uilo-size-28);
  align-items: center;
  justify-content: center;
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
  font-size: var(--uilo-font-size-13);
}

.page-source__brand-name {
  font-size: var(--uilo-font-size-14);
}

.page-source__links {
  display: flex;
  gap: var(--uilo-space-3);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.page-source__subscribe {
  margin-left: auto;
  padding: var(--uilo-space-1) var(--uilo-space-3);
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-12);
  cursor: pointer;
}

.page-source__crumbs {
  display: flex;
  gap: var(--uilo-space-2);
  padding: var(--uilo-space-3) 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.page-source__hero {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.page-source__eyebrow {
  width: fit-content;
  padding: calc(var(--uilo-space-1) / 2) var(--uilo-space-2);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}

.page-source__hero h1 {
  max-width: var(--uilo-size-420);
  font-size: var(--uilo-font-size-24);
  line-height: var(--uilo-line-height-tight);
}

.page-source__lead {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-14);
}

.page-source__meta {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
}

.page-source__avatar {
  width: calc(36 * var(--uilo-unit));
  height: calc(36 * var(--uilo-unit));
  border-radius: var(--uilo-radius-full);
}

.page-source__byline {
  display: flex;
  flex-direction: column;
  gap: calc(var(--uilo-space-1) / 2);
}

.page-source__byline strong {
  font-size: var(--uilo-font-size-13);
}

.page-source__byline span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.page-source__meta-actions {
  display: flex;
  gap: var(--uilo-space-2);
  margin-left: auto;
}

.page-source__meta-actions button {
  padding: var(--uilo-space-1) var(--uilo-space-3);
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  cursor: pointer;
}

.page-source__cover {
  width: 100%;
  height: var(--uilo-size-220);
  border-radius: var(--uilo-radius-lg);
  object-fit: cover;
}

.page-source__columns {
  display: grid;
  grid-template-columns: minmax(0, 1fr) calc(180 * var(--uilo-unit));
  gap: var(--uilo-space-4);
  margin-top: var(--uilo-space-6);
}

@media (width < 640px) {
  .page-source__columns {
    grid-template-columns: 1fr;
  }
}

.page-source__article {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.page-source__article h2 {
  margin-top: var(--uilo-space-2);
  font-size: var(--uilo-font-size-18);
}

.page-source__article h3 {
  margin-top: var(--uilo-space-2);
  font-size: var(--uilo-font-size-14);
}

.page-source__article p,
.page-source__article li {
  color: var(--uilo-color-text-secondary);
}

.page-source__article ul {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  padding-left: var(--uilo-space-4);
}

.page-source blockquote {
  padding: var(--uilo-space-3);
  border-left: var(--uilo-size-3) solid var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
}

.page-source__figure {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.page-source__figure img {
  width: 100%;
  height: calc(180 * var(--uilo-unit));
  border-radius: var(--uilo-radius-md);
  object-fit: cover;
}

.page-source__figure figcaption {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.page-source__code {
  padding: var(--uilo-space-3);
  overflow: auto;
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-canvas);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-relaxed);
}

.page-source__table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--uilo-font-size-12);
}

.page-source__table th,
.page-source__table td {
  padding: var(--uilo-space-2);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  text-align: left;
}

.page-source__table th {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
  font-weight: var(--uilo-font-weight-medium);
}

.page-source__aside {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.page-source__profile,
.page-source__tags,
.page-source__related {
  padding: var(--uilo-space-3);
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
}

.page-source__profile {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.page-source__profile-avatar {
  width: var(--uilo-size-44);
  height: var(--uilo-size-44);
  border-radius: var(--uilo-radius-full);
}

.page-source__profile-name {
  font-size: var(--uilo-font-size-14);
}

.page-source__profile-role,
.page-source__profile-bio {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.page-source__stats {
  display: flex;
  gap: var(--uilo-space-3);
  padding: var(--uilo-space-2) 0;
  border-top: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
}

.page-source__stats div {
  display: flex;
  flex-direction: column;
  gap: calc(var(--uilo-space-1) / 2);
}

.page-source__stats strong {
  font-size: var(--uilo-font-size-13);
}

.page-source__stats span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.page-source__follow {
  padding: var(--uilo-space-1) var(--uilo-space-3);
  border: var(--uilo-size-1) solid var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
  font-size: var(--uilo-font-size-12);
  cursor: pointer;
}

.page-source__tags h3,
.page-source__related h3 {
  margin-bottom: var(--uilo-space-2);
  font-size: var(--uilo-font-size-13);
}

.page-source__tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-1);
}

.page-source__tag-list span {
  padding: calc(var(--uilo-space-1) / 2) var(--uilo-space-2);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.page-source__related {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.page-source__related-item {
  display: flex;
  gap: var(--uilo-space-2);
  align-items: center;
}

.page-source__related-item img {
  width: var(--uilo-size-44);
  height: var(--uilo-size-44);
  border-radius: var(--uilo-radius-sm);
  object-fit: cover;
}

.page-source__related-text {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: calc(var(--uilo-space-1) / 2);
}

.page-source__related-text strong {
  font-size: var(--uilo-font-size-12);
}

.page-source__related-text span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.page-source__more {
  margin-top: var(--uilo-space-8);
}

.page-source__section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--uilo-space-3);
}

.page-source__section-head h2 {
  font-size: var(--uilo-font-size-18);
}

.page-source__section-head a {
  font-size: var(--uilo-font-size-12);
}

.page-source__cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(var(--uilo-size-160), 100%), 1fr));
  gap: var(--uilo-space-3);
}

.page-source__card {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  padding: var(--uilo-space-2);
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
}

.page-source__card img {
  width: 100%;
  height: calc(88 * var(--uilo-unit));
  border-radius: var(--uilo-radius-sm);
  object-fit: cover;
}

.page-source__card h3 {
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-snug);
}

.page-source__card p {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.page-source__card-meta {
  display: flex;
  gap: var(--uilo-space-1);
  align-items: center;
}

.page-source__card-meta img {
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
  border-radius: var(--uilo-radius-full);
}

.page-source__card-meta span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.page-source__discussion {
  margin-top: var(--uilo-space-8);
}

.page-source__discussion h2 {
  margin-bottom: var(--uilo-space-3);
  font-size: var(--uilo-font-size-18);
}

.page-source__form {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.page-source__form textarea {
  width: 100%;
  min-height: var(--uilo-size-72);
  padding: var(--uilo-space-2);
  border: var(--uilo-size-1) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font: inherit;
  resize: vertical;
}

.page-source__form-actions {
  display: flex;
  gap: var(--uilo-space-2);
}

.page-source__form-actions input {
  flex: 1;
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border: var(--uilo-size-1) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  font: inherit;
}

.page-source__form-actions button {
  padding: var(--uilo-space-1) var(--uilo-space-4);
  border: var(--uilo-size-1) solid var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
  font-size: var(--uilo-font-size-12);
  cursor: pointer;
}

.page-source__comment {
  display: flex;
  gap: var(--uilo-space-2);
  margin-top: var(--uilo-space-3);
  padding-top: var(--uilo-space-3);
  border-top: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
}

.page-source__comment img {
  width: var(--uilo-size-28);
  height: var(--uilo-size-28);
  border-radius: var(--uilo-radius-full);
}

.page-source__comment div {
  display: flex;
  flex-direction: column;
  gap: calc(var(--uilo-space-1) / 2);
}

.page-source__comment strong {
  font-size: var(--uilo-font-size-13);
}

.page-source__comment p {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.page-source__comment span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.page-source__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: var(--uilo-space-8);
  padding-top: var(--uilo-space-3);
  border-top: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.page-source__footer div {
  display: flex;
  gap: var(--uilo-space-3);
}
</style>
```

## API

### Props

| Prop          | Type               | Default                 | Description                                                             |
| ------------- | ------------------ | ----------------------- | ----------------------------------------------------------------------- |
| `rows?`       | `number`           | `3`                     | Row count when shapes is omitted.                                       |
| `animated?`   | `boolean`          | `true`                  | Whether shimmering.                                                     |
| `width?`      | `string \| number` | `'100%'`                | Row width; numbers are treated as pixels.                               |
| `height?`     | `string \| number` | `'var(--uilo-size-12)'` | Row height; numbers are treated as pixels.                              |
| `shapes?`     | `SkeletonShape[]`  | `[]`                    | Shape list rendered with absolute positioning.                          |
| `fullscreen?` | `boolean`          | `true`                  | Whether shape mode uses the viewport height (100vh) and clips overflow. |

### Type definitions

#### `SkeletonShape`

Skeleton shape abstracted from real DOM (coordinates relative to the skeleton container).

| Field     | Type                | Default | Description                                |
| --------- | ------------------- | ------- | ------------------------------------------ |
| `type`    | `SkeletonShapeType` | `—`     | Shape type.                                |
| `x`       | `number`            | `—`     | Offset from the container's left edge.     |
| `y`       | `number`            | `—`     | Offset from the container's top edge.      |
| `width`   | `number`            | `—`     | Width.                                     |
| `height`  | `number`            | `—`     | Height.                                    |
| `radius?` | `number`            | `—`     | Corner radius; ignored when `circle`.      |
| `rows?`   | `number`            | `—`     | Number of text lines; only used by `text`. |
| `gap?`    | `number`            | `—`     | Text line gap; only used by `text`.        |

#### `SkeletonShapeType`

Skeleton shape type.

```ts
'rect' | 'circle' | 'text';
```
