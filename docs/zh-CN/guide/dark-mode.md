# 暗黑模式

暗黑模式是 token 重映射，不是第二套组件样式。切换主题只改根节点的 `data-theme`。

## 效果对比

<ModeCompare
  light-label="浅色模式"
  dark-label="深色模式"
  caption="同一组真实组件在浅色与深色模式下的效果。"
/>

## 偏好档位

| 值       | 行为                                   |
| -------- | -------------------------------------- |
| `light`  | 始终浅色                               |
| `dark`   | 始终深色                               |
| `system` | 跟随 `prefers-color-scheme` 并实时更新 |

## 运行时切换

```ts
import { uiloConfig } from '@uilo/kit-config';

uiloConfig.set({ theme: 'system' });

// 之后可显式切换
uiloConfig.set({ theme: 'dark' });
```

创建实例时传 `persistThemeKey`，偏好会写入 `localStorage`，下次访问自动恢复。

## 通过配置实例设置

```ts
import { createUiloConfig } from '@uilo/kit-config';

const config = createUiloConfig(
  { theme: 'system', localeName: 'zh-CN' },
  { persistThemeKey: 'uilo-theme' },
);

app.use(config);
config.set({ theme: 'dark' });
```

## 避免首屏闪烁

在应用脚本之前、文档 head 内写入 `data-theme`：

```html
<script>
  const saved = localStorage.getItem('uilo-theme');
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme =
    saved === 'system' || !saved ? (dark ? 'dark' : 'light') : saved;
</script>
```

SSR 场景在服务端渲染同样的属性，保证首份 HTML 已带偏好。

## Electron 与多窗口

- 只有需要多窗口同步时才把偏好放到主进程；否则留在渲染进程。
- 同步时由主进程广播，各渲染进程调用 `config.set({ theme })`。
- 浮层容器保持在应用根节点，保证弹窗与下拉也使用深色表面。

## 验证

- 首屏无闪烁、无布局位移。
- 两种主题下文本、边框与焦点环对比度达标。
- 浮层、禁用态与骨架屏都使用深色映射。
- `prefers-reduced-motion` 下过渡仍然被收敛。

## 下一步

- [主题定制](/zh-CN/guide/theme)
- [Design tokens](/zh-CN/guide/tokens)
- [框架集成](/zh-CN/guide/integrations)

<script setup>
import ModeCompare from '../../.vitepress/components/ModeCompare.vue';
</script>
