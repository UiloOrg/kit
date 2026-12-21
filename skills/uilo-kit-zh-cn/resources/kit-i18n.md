---
name: uilo-kit-zh-cn-kit-i18n
description: "前端运行时多语言：对象访问、ICU 格式化与 Vue 集成。服务端语言包与生成 CLI 在 `@uilo/i18n`。"
---
# @uilo/kit-i18n 国际化

- 包：`@uilo/kit-i18n`
- 起始版本：0.1.4
- 文档：https://uiloorg.github.io/kit/zh-CN/components/kit-i18n
- 分类：函数

前端运行时多语言：对象访问、ICU 格式化与 Vue 集成。服务端语言包与生成 CLI 在 `@uilo/i18n`。

## 安装

```bash
pnpm add @uilo/kit-i18n
```

## 使用

```ts
import { createVueI18n } from '@uilo/kit-i18n/vue';
import zhCN from './locales/zh-CN.json';
import enUS from './locales/en-US.json';
import type { Messages } from './generated/messages';

export const { i18n, locale, setLocale } = createVueI18n<Messages>({
  messages: { 'zh-CN': zhCN, 'en-US': enUS },
  locale: 'zh-CN',
  fallbackLocale: 'zh-CN',
});
```

```vue
<h2>{{ i18n.launcher.auth.title }}</h2>
<p>{{ i18n.launcher.market.installed({ version: app.version }) }}</p>
```

- 对象访问，不提供 `t('key')`；带 ICU 参数的叶子是函数。
- 只做运行时；语言包生成与校验见 `@uilo/i18n` 的 `uilo-i18n` 命令。
- 缺语言或 key 时回退 `fallbackLocale`。

## API

### 函数

#### `createVueI18n`

```ts
createVueI18n<M extends object = Record<string, unknown>>(options: I18nOptions<M>)
```

| 参数      | 类型             | 默认值 | 说明 |
| --------- | ---------------- | ------ | ---- |
| `options` | `I18nOptions<M>` | —      | —    |

**返回值**：`void`
