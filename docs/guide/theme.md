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

## Per-token customization

Adjust any single token at runtime; keys may be full variable names or omit the `--uilo-` prefix. A `null` value removes the override:

```ts
import { setTokens } from '@uilo/kit-tokens';

setTokens({
  'color-action-primary': '#2563eb',
  'radius-md': '6px',
});

// Scoped to one container
setTokens({ 'color-action-primary': '#0ea5e9' }, { root: panelElement });

// Remove the override
setTokens({ 'color-action-primary': null });
```

Declarative configuration through the provider's `config.tokens`:

```vue
<UiloConfigProvider :config="{ tokens: { 'color-action-primary': '#2563eb' } }">
  <App />
</UiloConfigProvider>
```

## More

- [Dark mode](/guide/dark-mode)
- [Design tokens](/guide/tokens)
- [Layout and density](/guide/layout)

See `docs/tokens.md` in @uilo/kit-tokens for the full token list (per-key Chinese description, light default, and dark override), `applyTokens` / `setTokens`, and naming rules.

Attach the JSON Schema to a token config file for per-key descriptions and completion:

```json
{
  "$schema": "./node_modules/@uilo/kit-tokens/schema/tokens.schema.json",
  "color-action-primary": "#2563eb"
}
```
