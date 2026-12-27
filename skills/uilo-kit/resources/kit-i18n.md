---
name: uilo-kit-kit-i18n
description: "Frontend runtime i18n: object access, ICU formatting and Vue integration. Server message packs and the generation CLI live in `@uilo/i18n`."
---
# @uilo/kit-i18n i18n

- Package: `@uilo/kit-i18n`
- Since: 1.0.0
- Docs: https://uiloorg.github.io/kit/components/kit-i18n
- Category: Functions

Frontend runtime i18n: object access, ICU formatting and Vue integration. Server message packs and the generation CLI live in `@uilo/i18n`.

## Install

```bash
pnpm add @uilo/kit-i18n
```

## Usage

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

- Object access only; no `t('key')`; ICU leaves are functions.
- Runtime only; message generation and checks live in the `@uilo/i18n` CLI.
- Missing locale or key falls back to `fallbackLocale`.

## API

### Functions

#### `createVueI18n`

```ts
createVueI18n<M extends object = Record<string, unknown>>(options: I18nOptions<M>)
```

| Parameter | Type             | Default | Description |
| --------- | ---------------- | ------- | ----------- |
| `options` | `I18nOptions<M>` | —       | —           |

**Returns**: `void`
