# @uilo/kit-tokens

Uilo design tokens: colors, spacing, typography, radii, shadows, and theme variables exposed as CSS custom properties (`--uilo-*`).

## Install

```bash
pnpm add @uilo/kit-tokens
```

## Usage

Import once in the application entry:

```ts
import '@uilo/kit-tokens/style.css';
```

Components and pages consume variables only; never hardcode colors, spacing, or font sizes:

```css
.panel {
  padding: var(--uilo-space-4);
  color: var(--uilo-color-text-primary);
  background: var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-lg);
}
```

## Custom themes

### Light, dark, and system

Apply a preference with `setTheme`; `system` follows the OS and updates on change:

```ts
import { setTheme } from '@uilo/kit-tokens';

const dispose = setTheme('system', { persistKey: 'uilo-theme' });
setTheme('dark');
dispose();
```

Prevent the first-paint flash by setting the theme inline before the app script:

```html
<script>
  const saved = localStorage.getItem('uilo-theme');
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme =
    saved === 'system' || !saved ? (dark ? 'dark' : 'light') : saved;
</script>
```

### Brand themes

Brands override semantic tokens only; do not touch primitives or target component selectors:

```css
[data-brand='acme'] {
  --uilo-color-action-primary: oklch(0.55 0.21 262);
  --uilo-color-action-primary-hover: oklch(0.5 0.21 262);
  --uilo-color-action-primary-pressed: oklch(0.45 0.21 262);
}
```

```ts
import { setBrand } from '@uilo/kit-tokens';

setBrand('acme');
setBrand(null);
```

### Scoped overrides

Override variables on a container to affect only that subtree:

```css
.sidebar-accent {
  --uilo-color-action-primary: var(--uilo-color-blue-700);
}
```

For temporary overrides in JS, use `applyTokens`, which returns a restore function:

```ts
import { applyTokens } from '@uilo/kit-tokens';

const restore = applyTokens({
  'color-action-primary': 'oklch(0.5 0.2 260)',
  'radius-lg': '10px',
});
restore();
```

Keys accept full variable names (`--uilo-*`) or names without the `--uilo-` prefix.

### Conventions

- Only atomic variables and theme mappings; no component styles or layout.
- Add the semantic layer first, then map light/dark values.
- Name variables `--uilo-<category>-<semantic>`, e.g. `--uilo-color-bg-surface`.
- Brand and scoped overrides only replace semantic tokens, never primitives.
- Verify contrast and layout stability for every theme × brand combination.
