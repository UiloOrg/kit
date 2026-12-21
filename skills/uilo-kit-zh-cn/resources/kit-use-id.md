---
name: uilo-kit-zh-cn-kit-use-id
description: "为组件生成稳定、可读、可用于 `label` / `aria-*` 关联的 id。"
---
# @uilo/kit-use-id 唯一 ID

- 包：`@uilo/kit-use-id`
- 起始版本：0.1.3
- 文档：https://uiloorg.github.io/kit/zh-CN/components/kit-use-id
- 分类：组合式函数

为组件生成稳定、可读、可用于 `label` / `aria-*` 关联的 id。

## 安装

```bash
pnpm add @uilo/kit-use-id
```

## 使用

```ts
import { useId } from '@uilo/kit-use-id';

const id = useId(); // uilo-1
const fieldId = useId('field'); // field-2
```

- 同一组件实例内保持稳定，不会因重渲染变化。
- 默认前缀 `uilo`，可传入自定义前缀。
- 依赖 Vue 3.5+，不引入额外运行时。

## API

### 函数

#### `useId`

```ts
useId(prefix?: string): string
```

生成稳定、可读的组件内 id，用于 label/aria 关联。

| 参数      | 类型     | 默认值   | 说明                 |
| --------- | -------- | -------- | -------------------- |
| `prefix?` | `string` | `'uilo'` | id 前缀，默认 `uilo` |

**返回值**：`string`
