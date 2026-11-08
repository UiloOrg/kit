# @uilo/kit-use-id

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
