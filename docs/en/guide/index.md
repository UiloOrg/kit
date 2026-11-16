# Guide

Uilo Kit is a desktop-first component library: neutral surfaces, compact density, and a single accent color. All visuals are driven by `--uilo-*` tokens.

## Requirements

- Vue 3.5+
- A modern browser (recent Chromium / WebKit)

## Install

Install a single component:

```bash
pnpm add @uilo/kit-badge
```

Or install the aggregate package:

```bash
pnpm add @uilo/kit
```

## Usage

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <UBadge variant="success" label="Published" />
</template>
```

## Next

- [Getting started](/en/guide/getting-started)
- [Design principles](/en/guide/design)
- [Themes](/en/guide/theme)
- [Configuration](/en/guide/config)
- [Internationalization](/en/guide/i18n)
- [Components](/en/components/)
- [Playground](/en/playground)
