# 按需加载与样式

<PackageDocLink
  title="初始化样式与手动引入"
  href="/zh-CN/components/kit-style"
  description="全局 reset、基础排版与非标准构建流程的引入方式见组件文档。"
/>

## 安装方式

独立包（推荐）：

```bash
pnpm add @uilo/kit-badge @uilo/kit-button
```

聚合包：

```bash
pnpm add @uilo/kit
```

独立包只包含自身组件与依赖；聚合包统一重导出全部组件。

## 样式自动注入

每个组件包的产物入口会保留外部依赖导入，并自动注入 `@uilo/kit-style/style.css`；导入组件即可获得 tokens、全局 reset 与组件自身样式，无需额外引入 CSS。非标准构建流程的手动引入方式见[组件文档](/zh-CN/components/kit-style)。

## 打包与裁剪

组件包使用 ESM 入口与独立样式文件，支持 Vite、Rollup、webpack 等现代打包器。未使用的组件不会被应用入口引用；聚合包内部按组件重导出，具体裁剪由打包器决定。

## 样式覆盖

不要覆盖组件内部选择器。优先在 token 层调整：

```css
[data-brand='acme'] {
  --uilo-color-action-primary: oklch(0.55 0.21 262);
}
```

局部区域可以只覆盖容器变量：

```css
.sidebar-accent {
  --uilo-color-action-primary: var(--uilo-color-blue-700);
}
```

完整的 token 与主题能力见[主题定制](/zh-CN/guide/theme)与 @uilo/kit-tokens。

## 演练场

组件页的每个示例都可以在[演练场](/zh-CN/playground)中编辑运行；演练场只用于演示，不替代生产构建。

<script setup>
import PackageDocLink from '../../.vitepress/components/PackageDocLink.vue';
</script>
