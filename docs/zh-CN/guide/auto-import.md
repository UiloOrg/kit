# 按需与自动导入

独立包是最小单位。页面用到什么就导入什么；聚合包只提供便利，不保证更小体积。

## 手动导入

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UTable } from '@uilo/kit-table';
</script>
```

包入口会注入自身样式，不需要额外引入全局 CSS。

## 聚合包导入

```ts
import { UButton, UTable } from '@uilo/kit';
```

Tree shaking 取决于构建工具与引用方式。不要把整库全局注册；动态 `component` 查找与手写 `app.component()` 循环会把未使用代码留在产物里。

## 自动导入

`unplugin-vue-components` 可以把组件名解析到独立包。下面的 resolver 只是示例，例外必须显式维护映射：

```ts
// vite.config.ts
import Components from 'unplugin-vue-components/vite';
import { defineConfig } from 'vite';

const UiloResolver = (name: string) => {
  if (!/^U[A-Z]/.test(name)) return;
  const slug = name
    .replace(/^U/, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase();
  return { name, from: `@uilo/kit-${slug}` };
};

export default defineConfig({
  plugins: [Components({ resolvers: [UiloResolver] })],
});
```

注意：

- 该 resolver 假设组件名对应 `@uilo/kit-<slug>`；不符合的包要单独补映射。
- Provider 与组合式函数通常显式导入。
- 开启自动导入后必须做一次生产构建；漏解析只会在运行时暴露。

## 校验产物

- 用页面实际使用的导入构建一次。
- 确认未使用的组件包没有进入产物。
- 所有 `@uilo/kit-*` 版本保持一致，避免重复依赖。

## 下一步

- [安装](/zh-CN/guide/installation)
- [样式与导入](/zh-CN/guide/usage)
- [版本与兼容](/zh-CN/guide/versioning)
