# Themes

Visuals are driven by CSS variables (`--uilo-*`), split into system themes (light/dark), brand themes, and scoped overrides.

## Light and dark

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

## Brand themes

Brands override semantic tokens only; never touch primitives or component selectors:

```css
[data-brand='acme'] {
  --uilo-color-action-primary: oklch(0.55 0.21 262);
  --uilo-color-action-primary-hover: oklch(0.5 0.21 262);
}
```

```ts
import { setBrand } from '@uilo/kit-tokens';

setBrand('acme');
```

## Scoped overrides

Override variables on a container to affect only that subtree:

```css
.sidebar-accent {
  --uilo-color-action-primary: var(--uilo-color-blue-700);
}
```

## More

See [@uilo/kit-tokens](/en/components/kit-tokens) for the full token list, `applyTokens`, and naming rules.
