# 初始化样式 @uilo/kit-style

[English](https://github.com/UiloOrg/kit-style/blob/main/README.md) | 简体中文

> 自动生成，请修改包内 `content/zh-CN.md` 后运行 `pnpm docs:gen`。

Uilo 初始化样式：引入 design tokens，并提供最小的全局 reset 与基础排版。

- 分类：基础能力
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-style](https://github.com/UiloOrg/kit-style)
- 文档：[uilo.dev/zh-CN/components/kit-style](https://uilo.dev/zh-CN/components/kit-style)

## 安装

```bash
pnpm add @uilo/kit-style
```

## 使用

应用入口引入一次：

```ts
import '@uilo/kit-style/style.css';
```

使用组件库时无需手动引入：统一构建配置会把该样式作为外部依赖自动注入组件入口。

## 内容

- `@uilo/kit-tokens` 的主题变量
- `box-sizing`、`body` 排版、表单控件字体继承
- 默认滚动条：细轨道、圆角滑块与 token 化尺寸/颜色
- 链接、媒体元素与 `[hidden]` 基础处理

不在本包中加入业务样式或组件选择器。
