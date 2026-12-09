# FAQ

## Styles are missing

Styles are injected by the package entry:

```ts
import { UBadge } from '@uilo/kit-badge';
```

Import from the package name, not from `src` or internal paths. Only non-standard build setups need `@uilo/kit-badge/style.css`.

## Locale package is not applied

- Install a config instance (`app.use(createUiloConfig(...))`) or wrap the subtree with `UiloConfigProvider`;
- switch by passing a full package (`locale: enUS`) or only `localeName`;
- explicit props (`clear-label`, `prev-label`, …) win over the locale package.

See [Internationalization](/guide/i18n).

## Global `size` is ignored

Only components that support size read the global `size`; explicit props win. Make sure a config instance is installed and the component supports that size set.

## Overlays are clipped

Dialog, Drawer, Toast, and Tooltip mount to an automatically managed overlay root. For special stacking needs, set `overlayContainer`; do not put overlays inside `overflow: hidden` containers.

## Dark mode flashes on first paint

Set the theme inline before app scripts:

```html
<script>
  const saved = localStorage.getItem('uilo-theme');
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme =
    saved === 'system' || !saved ? (dark ? 'dark' : 'light') : saved;
</script>
```

See [Themes](/guide/theme).

## Can I use the playground in production?

No. The playground compiles and runs examples in the browser; it does not replace a production build or tests.

## Can I install a single component?

Yes. Each component is its own package, e.g. `pnpm add @uilo/kit-badge`. `@uilo/kit` is only for aggregate imports.

## Package versions do not match

Align every `@uilo/kit-*` package and `@uilo/kit` to the same version, then reinstall. Mixed versions cause duplicate dependencies, type errors, or duplicated styles.

## Auto import does not resolve

Check the component-to-package mapping, then run a production build. Unresolved components fail only at runtime; import exceptions explicitly. See [Auto import](/guide/auto-import).

## Is SSR supported?

Yes. Write `data-theme` inline before the app, keep the same `localeName` on server and client, and let overlays mount after hydration. See [Integrations](/guide/integrations).

## How do I report a problem?

Include version, browser, reproduction steps, and a minimal example in [GitHub Issues](https://github.com/UiloOrg/kit/issues).
