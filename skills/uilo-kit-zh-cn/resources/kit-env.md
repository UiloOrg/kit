---
name: uilo-kit-zh-cn-kit-env
description: "浏览器与容器环境识别：移动端、iOS / Android、微信、Electron、独立应用（PWA）与查询参数。"
---
# @uilo/kit-env 环境信息

- 包：`@uilo/kit-env`
- 起始版本：0.1.3
- 文档：https://uiloorg.github.io/kit/zh-CN/components/kit-env
- 分类：函数

浏览器与容器环境识别：移动端、iOS / Android、微信、Electron、独立应用（PWA）与查询参数。

## 安装

```bash
pnpm add @uilo/kit-env
```

## 使用

```ts
import { getEnvInfo, isMobile, isWeChat, getQueryParam } from '@uilo/kit-env';

if (isMobile() && isWeChat()) {
  // 微信内移动端分支
}
const env = getQueryParam('__env');
```

- `parseEnvInfo(ua, options)` 为纯函数，便于在非浏览器环境测试。
- 粗指针（`pointer: coarse`）参与移动端判定，避免仅靠 UA 误判平板/触屏设备。
- 不包含业务域名或部署环境判断；环境标识由调用方传入或读取查询参数。

## API

### 函数

#### `parseEnvInfo`

```ts
parseEnvInfo(userAgent: string, options?: ParseEnvOptions): EnvInfo
```

根据 UA 与运行特征识别环境，纯函数便于测试。

| 参数        | 类型              | 默认值 | 说明                 |
| ----------- | ----------------- | ------ | -------------------- |
| `userAgent` | `string`          | —      | 用户代理字符串。     |
| `options?`  | `ParseEnvOptions` | `{}`   | 指针与独立运行特征。 |

**返回值**：`EnvInfo`

#### `getEnvInfo`

```ts
getEnvInfo(): EnvInfo
```

读取当前运行环境。

**返回值**：`EnvInfo`

#### `isBrowser`

```ts
isBrowser(): boolean
```

是否为浏览器环境。

**返回值**：`boolean`

#### `isElectron`

```ts
isElectron(): boolean
```

是否运行在 Electron 渲染进程。

**返回值**：`boolean`

#### `isMobile`

```ts
isMobile(): boolean
```

是否为移动端。

**返回值**：`boolean`

#### `isIOS`

```ts
isIOS(): boolean
```

是否为 iOS。

**返回值**：`boolean`

#### `isAndroid`

```ts
isAndroid(): boolean
```

是否为 Android。

**返回值**：`boolean`

#### `isWeChat`

```ts
isWeChat(): boolean
```

是否在微信内。

**返回值**：`boolean`

#### `isStandalone`

```ts
isStandalone(): boolean
```

是否以独立应用（PWA）方式运行。

**返回值**：`boolean`

#### `getQueryParam`

```ts
getQueryParam(name: string, search?: string): string | null
```

读取 URL 查询参数。

| 参数      | 类型     | 默认值 | 说明                   |
| --------- | -------- | ------ | ---------------------- |
| `name`    | `string` | —      | 参数名。               |
| `search?` | `string` | —      | 查询串，默认当前地址。 |

**返回值**：`string | null`

### 类型定义

#### `EnvInfo`

浏览器/容器环境信息。

| 字段         | 类型      | 默认值 | 说明 |
| ------------ | --------- | ------ | ---- |
| `browser`    | `boolean` | `—`    | —    |
| `electron`   | `boolean` | `—`    | —    |
| `mobile`     | `boolean` | `—`    | —    |
| `ios`        | `boolean` | `—`    | —    |
| `android`    | `boolean` | `—`    | —    |
| `wechat`     | `boolean` | `—`    | —    |
| `standalone` | `boolean` | `—`    | —    |

#### `ParseEnvOptions`

环境识别选项。

| 字段             | 类型      | 默认值 | 说明                            |
| ---------------- | --------- | ------ | ------------------------------- |
| `coarsePointer?` | `boolean` | `—`    | 触屏指针（粗指针）。            |
| `standalone?`    | `boolean` | `—`    | 是否以独立应用（PWA）方式运行。 |
