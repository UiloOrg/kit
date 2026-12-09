# Design tokens

Every visual value is a CSS variable prefixed with `--uilo-`. Tokens are layered so themes and brands change values without touching component styles.

## Layers

| Layer     | Purpose                            | Example                     |
| --------- | ---------------------------------- | --------------------------- |
| Primitive | Raw values, not used by components | `--uilo-color-neutral-900`  |
| Semantic  | UI roles consumed by components    | `--uilo-color-text-primary` |
| Component | Local overrides, only when reused  | `--uilo-button-bg-primary`  |

Components consume semantic or component tokens. Primitive tokens are for building themes.

## Naming

`--uilo-<category>-<role>[-<state>]`

| Category | Example                                              |
| -------- | ---------------------------------------------------- |
| Color    | `--uilo-color-text-secondary`                        |
| Space    | `--uilo-space-4`                                     |
| Radius   | `--uilo-radius-md`                                   |
| Border   | `--uilo-border-width-hairline`                       |
| Align    | `--uilo-pixel-offset`                                |
| Control  | `--uilo-control-height-md`                           |
| Font     | `--uilo-font-size-body`, `--uilo-font-weight-medium` |
| Shadow   | `--uilo-shadow-sm`                                   |
| Motion   | `--uilo-duration-normal`, `--uilo-ease-out`          |

## Common tokens

| Role           | Token                          |
| -------------- | ------------------------------ |
| Primary text   | `--uilo-color-text-primary`    |
| Muted text     | `--uilo-color-text-muted`      |
| Surface        | `--uilo-color-bg-surface`      |
| Raised         | `--uilo-color-bg-raised`       |
| Default border | `--uilo-color-border-default`  |
| Border width   | `--uilo-border-width-hairline` |
| Pixel align    | `--uilo-pixel-offset`          |
| Focus ring     | `--uilo-color-focus-ring`      |
| Accent         | `--uilo-color-action-primary`  |
| Success        | `--uilo-color-state-success`   |
| Danger         | `--uilo-color-state-danger`    |
| Control height | `--uilo-control-height-md`     |

## Use tokens in CSS

```css
.panel {
  padding: var(--uilo-space-4);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
}

.tabs__indicator {
  bottom: calc(-1 * var(--uilo-pixel-offset));
}
```

## Override tokens at runtime

```ts
import { uiloConfig } from '@uilo/kit-config';

uiloConfig.set({
  tokens: {
    'color-action-primary': '#2563eb',
    'radius-md': '6px',
  },
});
```

Pass `tokens` to a child config instance for scoped overrides, or set a token to `null` to remove it. See [Themes](/guide/theme) for the full flow.

## Scoped themes

`data-theme` can be placed on any container; components inside render with that theme without affecting the rest of the page. This is useful for side-by-side comparisons or local regions:

```html
<section data-theme="dark">...</section>
```

## Touch scale

Touch devices use the same tokens but override the touch-critical values at the `pointer: coarse` breakpoint. The docs device preview simulates the same state with `html[data-uilo-touch]`, so mobile examples render exactly like a real touch device without changing component source.

| Token                         | Desktop | Touch             |
| ----------------------------- | ------- | ----------------- |
| `--uilo-control-height-touch` | `44px`  | `44px`            |
| `--uilo-font-size-12`         | `12px`  | `13px`            |
| `--uilo-font-size-13`         | `13px`  | `14px`            |
| `--uilo-font-size-14`         | `14px`  | `16px`            |
| `--uilo-font-size-input-sm`   | `12px`  | `max(16px, 1rem)` |
| `--uilo-font-size-input-md`   | `13px`  | `max(16px, 1rem)` |
| `--uilo-font-size-input-lg`   | `14px`  | `max(16px, 1rem)` |

Small text steps up one tier on touch; `16px` and above keep the same size. Layout stays in `px`; only typography uses `--uilo-font-unit` (`rem`).

## Component size scale

Component CSS uses `--uilo-size-<n>` for intrinsic dimensions instead of literal px. The scale is driven by `--uilo-unit`:

- Desktop: `--uilo-unit: 1px`, so `--uilo-size-20` resolves to `20px`.
- Touch: `--uilo-unit` stays `1px`; `--uilo-size-20` still resolves to `20px`.
- Font tokens use `--uilo-font-unit: 0.0625rem`; layout tokens (`space`, `size`, `icon-size`, `control-height`, `radius`, popup/drawer sizes) stay `px` and do not scale with the root font size.

## System text size

The library never overrides the root font size. Apps opt in at the shell:

```html
<meta name="text-scale" content="scale" />
```

```css
html {
  font-size: 100%; /* do not hardcode 16px */
}

/* iOS Safari / WKWebView only */
@supports (font: -apple-system-body) {
  html {
    font: -apple-system-body;
    font-family: system-ui, sans-serif;
  }
}
```

Android WebView hosts can call `setTextZoom()`. Do not combine `text-scale` with `env(preferred-text-scale)`.

```css
.u-badge {
  height: var(--uilo-size-20);
}
```

## Rules

- Do not hardcode colors, spacing, radii, shadows, borders, or intrinsic component sizes; use `--uilo-size-*` or a semantic token.
- Use `--uilo-pixel-offset` for 1px alignment nudges instead of literal `1px` / `-1px`.
- Override semantic tokens, not primitives, and never target internal component selectors.
- Brand themes belong in `[data-brand="..."]` blocks or `config.set({ brand })`.
- Add light and dark mappings together when a new token is required.

The full token list, descriptions, and light/dark values live in `@uilo/kit-tokens`.
