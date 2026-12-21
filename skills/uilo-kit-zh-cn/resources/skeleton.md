---
name: uilo-kit-zh-cn-skeleton
description: "加载中的占位骨架。推荐使用 CLI 插件 `@uilo/cli-skeleton` 从真实页面生成形状。"
---
# USkeleton 骨架屏

- 包：`@uilo/kit-skeleton`
- 起始版本：0.1.0
- 文档：https://uiloorg.github.io/kit/zh-CN/components/skeleton
- 分类：反馈

加载中的占位骨架。推荐使用 CLI 插件 `@uilo/cli-skeleton` 从真实页面生成形状。

## 安装

```bash
pnpm add @uilo/kit-skeleton
```

## 使用

```ts
import { USkeleton } from '@uilo/kit-skeleton';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { USkeleton } from '@uilo/kit-skeleton';
</script>

<template>
  <USkeleton :rows="3" />
</template>
```

### 静态骨架屏

```vue
<script setup lang="ts">
import { USkeleton } from '@uilo/kit-skeleton';
</script>

<template>
  <USkeleton :rows="2" :animated="false" :width="'min(640px, 100%)'" :height="16" />
</template>
```

### 形状构建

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

### 文章页骨架屏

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
        <span class="page-demo__note-badge">完整方案</span>
        <span class="page-demo__note-title">页面级骨架屏</span>
      </div>
      <p class="page-demo__note-text">
        由
        <a
          class="page-demo__note-link"
          href="https://github.com/UiloOrg/cli-skeleton"
          target="_blank"
          rel="noreferrer"
          >@uilo/cli-skeleton</a
        >
        根据下方原始页面生成；形状保留完整页面，默认按 100vh 裁剪显示。
      </p>
    </div>
    <div class="page-demo__stage">
      <USkeleton :shapes="pageShapes" />
    </div>
    <details ref="sourceRef" class="page-demo__source">
      <summary class="page-demo__summary">查看原始页面</summary>
      <div class="page-demo__viewport">
        <div class="page-source">
          <header class="page-source__nav">
            <div class="page-source__brand">
              <span class="page-source__logo">U</span>
              <span class="page-source__brand-name">Uilo Journal</span>
            </div>
            <nav class="page-source__links">
              <a>设计</a>
              <a>工程</a>
              <a>产品</a>
            </nav>
            <button type="button" class="page-source__subscribe">订阅</button>
          </header>

          <div class="page-source__crumbs">
            <a>首页</a>
            <span>/</span>
            <a>设计</a>
            <span>/</span>
            <span>界面系统</span>
          </div>

          <section class="page-source__hero">
            <span class="page-source__eyebrow">专题 · 界面系统</span>
            <h1>构建可持续演进的界面体系</h1>
            <p class="page-source__lead">
              从设计令牌到组件边界，梳理一套团队可以长期维护、逐步扩展的界面基础设施。
            </p>
            <div class="page-source__meta">
              <img class="page-source__avatar" :src="avatar" alt="" />
              <div class="page-source__byline">
                <strong>林一</strong>
                <span>2026 年 11 月 19 日 · 8 分钟阅读</span>
              </div>
              <div class="page-source__meta-actions">
                <button type="button">收藏</button>
                <button type="button">分享</button>
              </div>
            </div>
            <img class="page-source__cover" :src="cover" alt="" />
          </section>

          <div class="page-source__columns">
            <article class="page-source__article">
              <p>
                设计系统不是一套静态规范，而是一条持续流动的协作链路。它把设计意图、实现细节与使用反馈连接在一起，让每一次界面调整都能被复用和验证。
              </p>

              <h2>从设计令牌开始</h2>
              <p>
                颜色、间距、圆角与字体是界面的最小语言单位。先把这些决定沉淀成令牌，组件和页面才有稳定的共同基础，主题切换与多端适配也不会各自为战。
              </p>
              <blockquote>
                令牌负责表达设计意图，组件负责约束使用方式，页面只组合已经验证过的能力。
              </blockquote>

              <h2>组件与页面的边界</h2>
              <p>
                组件应该封装交互与可访问性，页面负责业务编排。把请求、路由与领域状态留在页面层，组件才能在不同场景中保持可预测的行为。
              </p>
              <figure class="page-source__figure">
                <img :src="figure" alt="" />
                <figcaption>图 1：基础层、组件层与页面层之间的职责划分。</figcaption>
              </figure>

              <h3>落地清单</h3>
              <ul>
                <li>先统一颜色、间距与字体的命名方式。</li>
                <li>为每个组件补齐状态、键盘操作与无障碍名称。</li>
                <li>把页面级组合沉淀成区块，而不是复制布局。</li>
                <li>用真实内容验证长文本、图片与窄屏表现。</li>
              </ul>
              <p>
                当组件库覆盖了常见状态，团队讨论就会从“这个按钮多大”转向“这个流程是否清楚”。这才是界面体系真正开始产生价值的地方。
              </p>

              <pre class="page-source__code"><code>const theme = createTheme({
  color: tokens.color,
  radius: tokens.radius,
  spacing: tokens.spacing,
});</code></pre>

              <table class="page-source__table">
                <thead>
                  <tr>
                    <th>层级</th>
                    <th>关注点</th>
                    <th>负责人</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>令牌</td>
                    <td>视觉语言</td>
                    <td>设计</td>
                  </tr>
                  <tr>
                    <td>组件</td>
                    <td>交互契约</td>
                    <td>前端</td>
                  </tr>
                  <tr>
                    <td>页面</td>
                    <td>业务编排</td>
                    <td>产品</td>
                  </tr>
                </tbody>
              </table>
            </article>

            <aside class="page-source__aside">
              <section class="page-source__profile">
                <img class="page-source__profile-avatar" :src="avatar" alt="" />
                <strong class="page-source__profile-name">林一</strong>
                <span class="page-source__profile-role">界面工程师</span>
                <p class="page-source__profile-bio">关注设计系统、组件工程与可访问性。</p>
                <div class="page-source__stats">
                  <div><strong>42</strong><span>文章</span></div>
                  <div><strong>8</strong><span>专题</span></div>
                  <div><strong>1.2k</strong><span>关注</span></div>
                </div>
                <button type="button" class="page-source__follow">关注作者</button>
              </section>

              <section class="page-source__tags">
                <h3>标签</h3>
                <div class="page-source__tag-list">
                  <span>设计系统</span>
                  <span>组件</span>
                  <span>可访问性</span>
                  <span>前端</span>
                </div>
              </section>

              <section class="page-source__related">
                <h3>相关阅读</h3>
                <a class="page-source__related-item">
                  <img :src="thumbOne" alt="" />
                  <span class="page-source__related-text">
                    <strong>用令牌统一多端主题</strong>
                    <span>6 分钟阅读</span>
                  </span>
                </a>
                <a class="page-source__related-item">
                  <img :src="thumbTwo" alt="" />
                  <span class="page-source__related-text">
                    <strong>组件状态的完整清单</strong>
                    <span>9 分钟阅读</span>
                  </span>
                </a>
                <a class="page-source__related-item">
                  <img :src="thumbThree" alt="" />
                  <span class="page-source__related-text">
                    <strong>页面区块的拆分方式</strong>
                    <span>5 分钟阅读</span>
                  </span>
                </a>
              </section>
            </aside>
          </div>

          <section class="page-source__more">
            <div class="page-source__section-head">
              <h2>更多文章</h2>
              <a>查看全部</a>
            </div>
            <div class="page-source__cards">
              <article class="page-source__card">
                <img :src="cardOne" alt="" />
                <h3>把设计稿拆成可复用的区块</h3>
                <p>从页面结构出发，识别稳定的组合单元。</p>
                <div class="page-source__card-meta">
                  <img :src="avatar" alt="" />
                  <span>林一 · 11 月 12 日</span>
                </div>
              </article>
              <article class="page-source__card">
                <img :src="cardTwo" alt="" />
                <h3>组件测试应该覆盖什么</h3>
                <p>从可访问性到交互状态，建立最小验证集。</p>
                <div class="page-source__card-meta">
                  <img :src="avatar" alt="" />
                  <span>周然 · 11 月 08 日</span>
                </div>
              </article>
              <article class="page-source__card">
                <img :src="cardThree" alt="" />
                <h3>让主题切换保持可预测</h3>
                <p>令牌、层级与边界条件的处理方式。</p>
                <div class="page-source__card-meta">
                  <img :src="avatar" alt="" />
                  <span>陈默 · 11 月 03 日</span>
                </div>
              </article>
            </div>
          </section>

          <section class="page-source__discussion">
            <h2>讨论</h2>
            <div class="page-source__form">
              <textarea rows="3" placeholder="写下你的想法"></textarea>
              <div class="page-source__form-actions">
                <input type="text" placeholder="邮箱地址" />
                <button type="button">发表</button>
              </div>
            </div>
            <div class="page-source__comment">
              <img :src="avatar" alt="" />
              <div>
                <strong>周然</strong>
                <p>落地清单很实用，尤其是用真实内容验证长文本这一点。</p>
                <span>2 小时前</span>
              </div>
            </div>
            <div class="page-source__comment">
              <img :src="avatar" alt="" />
              <div>
                <strong>陈默</strong>
                <p>希望后续可以补充组件与页面之间的数据流约定。</p>
                <span>5 小时前</span>
              </div>
            </div>
          </section>

          <footer class="page-source__footer">
            <span>© 2026 Uilo Journal</span>
            <div>
              <a>关于</a>
              <a>隐私</a>
              <a>联系</a>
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

### 属性

| 属性          | 类型               | 默认值                  | 说明                                                     |
| ------------- | ------------------ | ----------------------- | -------------------------------------------------------- |
| `rows?`       | `number`           | `3`                     | 行数；未提供 `shapes` 时生效。                           |
| `animated?`   | `boolean`          | `true`                  | 是否播放扫光动效。                                       |
| `width?`      | `string \| number` | `'100%'`                | 每行宽度；未提供 `shapes` 时生效。                       |
| `height?`     | `string \| number` | `'var(--uilo-size-12)'` | 每行高度；未提供 `shapes` 时生效。                       |
| `shapes?`     | `SkeletonShape[]`  | `[]`                    | 形状列表；提供时按绝对定位渲染。                         |
| `fullscreen?` | `boolean`          | `true`                  | 形状模式是否按动态视口高度（100dvh）渲染并裁剪超出内容。 |

### 类型定义

#### `SkeletonShape`

基于真实 DOM 抽象出的骨架形状（坐标相对骨架容器）。

| 字段      | 类型                | 默认值 | 说明                         |
| --------- | ------------------- | ------ | ---------------------------- |
| `type`    | `SkeletonShapeType` | `—`    | 形状类型。                   |
| `x`       | `number`            | `—`    | 相对容器的左边距。           |
| `y`       | `number`            | `—`    | 相对容器的上边距。           |
| `width`   | `number`            | `—`    | 宽度。                       |
| `height`  | `number`            | `—`    | 高度。                       |
| `radius?` | `number`            | `—`    | 圆角；`circle` 忽略该值。    |
| `rows?`   | `number`            | `—`    | 文本行数；仅 `text` 使用。   |
| `gap?`    | `number`            | `—`    | 文本行间距；仅 `text` 使用。 |

#### `SkeletonShapeType`

骨架形状类型。

```ts
'rect' | 'circle' | 'text';
```
