# 主题定制

Uilo 的视觉由 CSS 变量 `--uilo-*` 驱动，主题分为系统主题（浅/深）、品牌主题与局部覆盖三层。完整 token 列表、可视化定制与导入/导出配置见组件文档。

<PackageDocLink
  title="完整 token 列表与可视化定制"
  href="/zh-CN/components/theme-customize"
  description="实时调整全部 token、导入导出 JSON，并查看组件总览。"
/>

## 深浅色

用 `config.set({ theme })` 切换系统、浅色或深色；`persistThemeKey` 记住用户选择，`system` 模式会监听系统变化。

```ts
import { uiloConfig } from '@uilo/kit-config';

uiloConfig.set({ theme: 'system' });
uiloConfig.set({ theme: 'dark' });
```

首屏防闪烁与完整用法见[组件文档](/zh-CN/components/theme-customize)。

## 品牌主题

品牌只覆盖 semantic token，不改 primitive、不写组件选择器：

```css
[data-brand='acme'] {
  --uilo-color-action-primary: oklch(0.55 0.21 262);
}
```

```ts
import { uiloConfig } from '@uilo/kit-config';

uiloConfig.set({ brand: 'acme' });
```

## 局部覆盖

只影响某个容器时，直接在该容器上覆盖变量：

```css
.sidebar-accent {
  --uilo-color-action-primary: var(--uilo-color-blue-700);
}
```

## 逐项统一定制

运行时用 `config.set({ tokens })` 覆盖任意 token；键可写完整变量名或省略 `--uilo-` 前缀，值为 `null` 时移除覆盖。完整键名与默认值见组件文档。

```ts
import { uiloConfig } from '@uilo/kit-config';

uiloConfig.set({ tokens: { 'color-action-primary': '#2563eb' } });
```

声明式配置使用 Provider 的 `config.tokens`，同样支持按容器覆盖。

## 延伸阅读

- [暗黑模式](/zh-CN/guide/dark-mode)
- [Design tokens](/zh-CN/guide/tokens)
- [布局与密度](/zh-CN/guide/layout)
- [组件文档：定制主题](/zh-CN/components/theme-customize)

<script setup>
import PackageDocLink from '../../.vitepress/components/PackageDocLink.vue';
</script>
