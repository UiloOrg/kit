# Base style @uilo/kit-style

English | [简体中文](https://github.com/UiloOrg/kit-style/blob/main/README.zh-CN.md)

> Auto-generated. Edit `content/zh-CN.md` in this package, then run `pnpm docs:gen`.

Uilo base styles: loads design tokens and provides a minimal global reset and typography baseline.

- Category：Foundations
- Since：0.1.0
- Repository：[UiloOrg/kit-style](https://github.com/UiloOrg/kit-style)
- Documentation：[uilo.dev/components/kit-style](https://uilo.dev/components/kit-style)

## Install

```bash
pnpm add @uilo/kit-style
```

## Usage

Import once in your application entry:

```ts
import '@uilo/kit-style/style.css';
```

No manual import is needed when using Uilo components: the shared build config injects this stylesheet as an external dependency into every component entry.

## Contents

- Theme variables from `@uilo/kit-tokens`
- `box-sizing`, `body` typography, form-control font inheritance
- Default scrollbars: thin track, rounded thumb, tokenized size and colors
- Base handling for links, media elements, and `[hidden]`

Business styles and component selectors do not belong in this package.
