---
name: uilo-kit-zh-cn-kit-sub-components
description: "复合组件透传的共享实现：把「内部子组件配置」与「组件自身 props/events」按固定优先级合并。"
---
# @uilo/kit-sub-components 复合组件透传

- 包：`@uilo/kit-sub-components`
- 起始版本：0.1.2
- 文档：https://uiloorg.github.io/kit/zh-CN/components/kit-sub-components
- 分类：通用

复合组件透传的共享实现：把「内部子组件配置」与「组件自身 props/events」按固定优先级合并。

## 安装

```bash
pnpm add @uilo/kit-sub-components
```

## 使用

```ts
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';

const merged = mergeSubProps(props.subComponents?.link?.props, {
  href,
  target,
  rel,
  variant,
  underline,
  disabled,
});

const events = mergeSubEvents(props.subComponents?.link?.events, {
  click: (event: MouseEvent) => void navigate(event),
});
```

## 语义

| 函数             | 规则                                                         |
| ---------------- | ------------------------------------------------------------ |
| `mergeSubProps`  | 内部配置在前，组件自身值覆盖；外层未写的属性才走内部配置     |
| `mergeSubEvents` | 内部处理器先执行，调用方处理器随后；两者都执行、只追加不替换 |

- 优先级：内部组件默认值 → `subComponents.<key>.props` → 外层自有值；外层要接管的属性必须显式给出，不需要额外的保护项清单。
- 组件特有的内部组件名、可透传 props/events/slots 说明属于文档口径，写在组件 `meta.ts` / TSDoc，不再维护独立清单文件。

## 类型

`EventHandlers<E>` 把 `defineEmits` 的声明映射为同名处理函数集合，用于 `subComponents.*.events` 的类型约束。

## API

### 函数

#### `mergeSubEvents`

```ts
mergeSubEvents<H extends Record<string, (...args: never[]) => void>>(subEvents: Partial<H> | undefined, ownEvents: Partial<H>): Partial<H>
```

合并内部事件：组件自身处理器先执行，调用方通过 `subComponents` 追加的处理器随后，两者都执行。

自身处理器承载组件状态机（导航、关闭等），只能被追加、不能被调用方替换。

| 参数        | 类型                      | 默认值 | 说明 |
| ----------- | ------------------------- | ------ | ---- |
| `subEvents` | `Partial<H> \| undefined` | —      | —    |
| `ownEvents` | `Partial<H>`              | —      | —    |

**返回值**：`Partial<H>`

#### `mergeSubProps`

```ts
mergeSubProps<T extends object>(subProps: Partial<T> | undefined, ownProps: T): T
```

合并内部组件 props：内部配置在前，外层自有值覆盖，外层此时已含组件自身 props 的计算结果。

优先级从低到高为「内部组件默认值 → `subComponents.<key>.props` → 外层自有值」，
因此外层接管的属性天然不会被内部配置覆盖，不需要额外的保护项清单。

| 参数       | 类型                      | 默认值 | 说明 |
| ---------- | ------------------------- | ------ | ---- |
| `subProps` | `Partial<T> \| undefined` | —      | —    |
| `ownProps` | `T`                       | —      | —    |

**返回值**：`T`

### 类型定义

#### `EventHandlers`

事件处理器映射：把 emits 声明转换为同名处理函数的可选集合。

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```
