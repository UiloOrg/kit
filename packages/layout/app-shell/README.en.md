# UAppShell App shell

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Page-level skeleton composed of header, aside, main and footer; stacks vertically when a header or footer is present, otherwise lays out horizontally.

- Category：Layout
- Since：0.1.0
- Repository：[UiloOrg/kit-app-shell](https://github.com/UiloOrg/kit-app-shell)

## Install

```bash
pnpm add @uilo/kit-app-shell
```

## Usage

```vue
<script setup lang="ts">
import { UAppAside, UAppFooter, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
</script>

<template>
  <UAppShell class="shell">
    <UAppHeader class="shell__header">Header</UAppHeader>
    <UAppShell>
      <UAppAside class="shell__aside" width="160px">Aside</UAppAside>
      <UAppMain class="shell__main">Main</UAppMain>
    </UAppShell>
    <UAppFooter class="shell__footer">Footer</UAppFooter>
  </UAppShell>
</template>

<style scoped>
.shell {
  height: 280px;
  overflow: hidden;
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.shell__header,
.shell__footer,
.shell__aside {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.shell__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Basic app shell
- `MenuLayoutDemo.en-US.vue`: Sidebar menu layout

## API

### UAppAside

#### Props

| Prop     | Type     | Default   | Description              |
| -------- | -------- | --------- | ------------------------ |
| `width?` | `string` | `'300px'` | Width as any CSS length. |
| `tag?`   | `string` | `'aside'` | Root element tag.        |

#### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Children.   |

### UAppFooter

#### Props

| Prop      | Type     | Default    | Description               |
| --------- | -------- | ---------- | ------------------------- |
| `height?` | `string` | `'60px'`   | Height as any CSS length. |
| `tag?`    | `string` | `'footer'` | Root element tag.         |

#### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Children.   |

### UAppHeader

#### Props

| Prop      | Type     | Default    | Description               |
| --------- | -------- | ---------- | ------------------------- |
| `height?` | `string` | `'60px'`   | Height as any CSS length. |
| `tag?`    | `string` | `'header'` | Root element tag.         |

#### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Children.   |

### UAppMain

#### Props

| Prop   | Type     | Default  | Description       |
| ------ | -------- | -------- | ----------------- |
| `tag?` | `string` | `'main'` | Root element tag. |

#### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Children.   |

### UAppShell

#### Props

| Prop         | Type               | Default | Description       |
| ------------ | ------------------ | ------- | ----------------- |
| `direction?` | `AppShellDirection | 'auto'` | `'auto'`          | Layout direction; auto infers from children. |
| `tag?`       | `string`           | `'div'` | Root element tag. |

#### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Children.   |

### Type definitions

#### `AppShellDirection`

骨架排列方向。

```ts
'horizontal' | 'vertical';
```
