# Themes

Visuals are driven by CSS variables (`--uilo-*`), split into system themes (light/dark), brand themes, and scoped overrides. The full token list, visual editor, and JSON import/export live in the component docs.

<PackageDocLink
  title="Full token list and visual editor"
  href="/components/theme-customize"
  description="Adjust every token live, import or export JSON, and browse the component gallery."
/>

## Light and dark

Use `config.set({ theme })` to switch between system, light, and dark; `persistThemeKey` remembers the choice and `system` listens for OS changes.

```ts
import { uiloConfig } from '@uilo/kit-config';

uiloConfig.set({ theme: 'system' });
uiloConfig.set({ theme: 'dark' });
```

First-paint handling and the full API are covered in the [component docs](/components/theme-customize).

## Brand themes

Brands override semantic tokens only; never touch primitives or component selectors:

```css
[data-brand='acme'] {
  --uilo-color-action-primary: oklch(0.55 0.21 262);
}
```

```ts
import { uiloConfig } from '@uilo/kit-config';

uiloConfig.set({ brand: 'acme' });
```

## Scoped overrides

Override variables on a container when only that region should change:

```css
.sidebar-accent {
  --uilo-color-action-primary: var(--uilo-color-blue-700);
}
```

## Per-token overrides

Use `config.set({ tokens })` at runtime for any token; keys accept the full variable name or the name without `--uilo-`, and `null` removes an override. See the component docs for every key and default.

```ts
import { uiloConfig } from '@uilo/kit-config';

uiloConfig.set({ tokens: { 'color-action-primary': '#2563eb' } });
```

Declarative config uses the provider's `config.tokens` and supports the same scoped overrides.

## Next

- [Dark mode](/guide/dark-mode)
- [Design tokens](/guide/tokens)
- [Layout and density](/guide/layout)
- [Component docs: themes](/components/theme-customize)

<script setup>
import PackageDocLink from '../.vitepress/components/PackageDocLink.vue';
</script>
