# @uilo/kit

> Uilo 前端基础库：Vue 组件、组合式函数、纯函数与基础设施的聚合入口。

## 安装

```bash
pnpm add @uilo/kit
```

## 使用

```ts
import { UButton } from '@uilo/kit';
import '@uilo/kit-button/style.css';
```

```vue
<UButton>保存</UButton>
```

## 结构

```text
packages/
  basic/                # 基础：button、icon-button、link、badge
  form/                 # 表单：input、select、checkbox…
  feedback/             # 反馈：alert、toast、progress…
  layout/               # 布局：card、tabs、grid…
  navigation/           # 导航：pagination、breadcrumb…
  overlay/              # 浮层：dialog、tooltip…
  data/                 # 数据：table、tree…
  hooks/                # Vue 组合式函数：use-id、use-controllable-state
  commons/              # 基础能力：tokens、config、overlay
    tokens/             # @uilo/kit-tokens
    config/             # @uilo/kit-config
    overlay/            # @uilo/kit-overlay
docs/                   # VitePress 组件文档（由 @uilo/cli-docs 生成）
```

- 每个组件是独立 Git 仓（`UiloOrg/kit-<名称>`），在父仓以 submodule 引入；仓内自带 `AGENTS.md`、`src/*.types.ts`（TSDoc 属性/事件/插槽说明）、`src/meta.ts`（组件元信息）、`examples/*.vue`、`tests/`、独立 `package.json`。
- 示例按语言拆分：`<ExampleKey>.vue` 为中文源，必须同时提供 `<ExampleKey>.en-US.vue`；含中文文案却缺少英文示例时 `pnpm docs:gen` 直接失败。
- 组件内不硬编码用户可见文案；文案走 props / slots，默认值保持语言中立。
- 共享规则见 `docs/agents/frontend/组件规范.md` 与 `docs/agents/frontend/组件文档与示例.md`。
- 站点页面由父仓聚合生成（不入库）；各组件仓的 `README.md` / `README.en.md` 由子仓 `uilo-docs --root . --standalone` 生成后**提交入库**，供仓库首页与 npm 页面展示。
- 中文是唯一源文本；英文文档按增量翻译缓存生成。

## 全局配置

```ts
import { UiloConfigProvider } from '@uilo/kit-config';
import { createApp } from 'vue';

createApp(App)
  .use(UiloConfigProvider, {
    config: { locale: 'zh-CN', size: 'md', messages: { 'zh-CN': { 'button.submit': '提交' } } },
  })
  .mount('#app');
```

- 默认语言 `zh-CN`、默认尺寸 `md`；组件 props 显式传值时优先。
- `useUiloConfig()` 读取配置，`useUiloLocale()` 提供 `t(key)` 与当前语言。
- 构建配置统一来自 CLI 的 `@uilo/cli-config`，组件不自行维护 Vite/Vitest 配置。

## 浮层挂载

dialog、drawer、toast、popover、dropdown、tooltip 默认挂到按类型区分的容器：

```html
<div class="uilo-overlay-root" data-uilo-overlay-root>
  <div class="uilo-overlay-container uilo-overlay-container--dialog" data-uilo-overlay="dialog">
    <div class="u-dialog">…</div>
  </div>
</div>
```

- 浮层全部关闭后，空容器与根节点自动移除。
- 全局：`setDefaultOverlayContainer('#app')`（`@uilo/kit-overlay`）。
- 单次：组件传 `append-to`，或调用 `resolveOverlayContainer('dialog', target)`。

## 命令

| 命令                    | 说明                                             |
| ----------------------- | ------------------------------------------------ |
| `pnpm build`            | 构建聚合入口                                     |
| `pnpm components:build` | 构建全部组件与通用能力子项目                     |
| `pnpm components:test`  | 运行全部组件测试                                 |
| `pnpm docs:gen`         | 调用 `@uilo/cli-docs` 生成站点页面、组件总览与翻译清单 |
| `pnpm docs:dev`         | 本地预览文档                                     |
| `pnpm docs:build`       | 构建静态文档                                     |
| `pnpm docs:translate`   | 调用 `@uilo/cli-docs translate` 补齐英文（增量） |

## 增量翻译

1. `pnpm docs:gen` 生成 `docs/i18n-missing.json`，列出未翻译的 key 与中文源文。
2. 设置 `UILO_DOC_TRANSLATOR` 为翻译命令，运行 `pnpm docs:translate`。
   命令从 stdin 读取 `{ locale, component, entries }`，向 stdout 输出 `{"translations": {"key": "text"}}`。
3. 翻译结果写入 `components/<name>/src/i18n/en-US.json`，再次生成文档时复用。

## 文档生成

`@uilo/cli-docs` 会：

- 解析 `src/*.types.ts` 的 `Props` / `Emits` / `Slots` 接口与 TSDoc；
- 读取 `src/meta.ts` 的中英文元信息；
- 扫描 `examples/*.vue` 与 `examples/*.<locale>.vue` 作为真实可运行示例，按文档语言选择对应版本；
- 生成 `docs/components/<slug>.md`、`docs/en/components/<slug>.md`、sidebar、总览与每个组件的 `README.md` / `README.en.md`。
