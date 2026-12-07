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
import { setTokens } from '@uilo/kit-tokens';

setTokens({
  'color-action-primary': '#2563eb',
  'radius-md': '6px',
});
```

Pass a root element to scope the override, or `null` to remove it. Use the provider's `config.tokens` for declarative overrides; see [Themes](/guide/theme).

## Scoped themes

`data-theme` can be placed on any container; components inside render with that theme without affecting the rest of the page. This is useful for side-by-side comparisons or local regions:

```html
<section data-theme="dark">...</section>
```

## Touch scale

Touch devices use the same tokens but override the touch-critical values at the `pointer: coarse` breakpoint. The docs device preview simulates the same state with `html[data-uilo-touch]`, so mobile examples render exactly like a real touch device without changing component source.

| Token                         | Desktop | Touch     |
| ----------------------------- | ------- | --------- |
| `--uilo-control-height-touch` | `44px`  | `2.75rem` |
| `--uilo-font-size-input-sm`   | `12px`  | `1rem`    |
| `--uilo-font-size-input-md`   | `13px`  | `1rem`    |
| `--uilo-font-size-input-lg`   | `14px`  | `1rem`    |

## Component size scale

Component CSS uses `--uilo-size-<n>` for intrinsic dimensions instead of literal px. The scale is driven by `--uilo-unit`:

- Desktop: `--uilo-unit: 1px`, so `--uilo-size-20` resolves to `20px`.
- Touch: `--uilo-unit: 0.0625rem`, so `--uilo-size-20` resolves to `1.25rem`.
- Semantic length tokens (`space`, `font-size`, `icon-size`, `control-height`, `radius`, popup/drawer sizes) use the same unit, so they stay `px` on desktop and become `rem` on touch.

```css
.u-badge {
  height: var(--uilo-size-20);
}
```

## Rules

- Do not hardcode colors, spacing, radii, shadows, borders, or intrinsic component sizes; use `--uilo-size-*` or a semantic token.
- Use `--uilo-pixel-offset` for 1px alignment nudges instead of literal `1px` / `-1px`.
- Override semantic tokens, not primitives, and never target internal component selectors.
- Brand themes belong in `[data-brand="..."]` blocks or `setBrand`.
- Add light and dark mappings together when a new token is required.

The full token list, descriptions, and light/dark values live in `@uilo/kit-tokens`.
