# Guide

Uilo Kit is a frontend capability suite for Vue 3, not just a collection of components. It ships UI components alongside composables, browser functions and foundation libraries, and each capability is an independent npm package.

The difference is what sits underneath the components: responsive behavior that reacts to input, routing that does not couple components to vue-router, imperative APIs with the same power as declarative ones, sub-components you can customize, layered design tokens, and global defaults that cover props, events and slots.

## Why Uilo Kit

### Six capabilities that change how you build

| Capability                                  | What you get                                                                                                                                                                                                    |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Responsive to the interaction layer         | Container queries plus pointer detection; layout stays in px, type stays in rem, and touch switches to the right surface. See [Layout and density](/guide/layout).                                              |
| Routing without coupling                    | A `Location` abstraction built from strategies and plugins. Components never depend on vue-router, and external links go through the injected `openExternal`. See [kit-navigation](/components/kit-navigation). |
| Imperative APIs with full power             | `openDialog` and `openImperative` accept props, events, slots and exit transitions, so imperative calls match declarative components. See [kit-overlay](/components/kit-overlay).                               |
| Sub-components you can customize            | One `subComponents` contract passes props, events and slots with a fixed priority, plus template slots and exposed refs. See [Composition](/guide/composition).                                                 |
| Layered design tokens                       | Primitive to semantic to component, with OKLCH color scales, per-token runtime overrides and scoped themes. See [Design tokens](/guide/tokens) and [Themes](/guide/theme).                                      |
| Global defaults for props, events and slots | `componentsDefault` covers all three. Nested providers merge, scope and restore automatically. See [Configuration](/guide/config).                                                                              |

### Engineering you don't have to rebuild

- **One package per capability** — install a single component with its own version, tests and CI; the aggregate `@uilo/kit` only re-exports.
- **Accessible by default** — APG keyboard and focus patterns, ARIA semantics, focus traps and reduced motion. See [Accessibility](/guide/accessibility).
- **Localized built-in copy** — close, clear, pagination and empty states follow one locale package. See [Internationalization](/guide/i18n).
- **Styles that stay scoped** — the default style mode only touches Uilo components, leaving your host app's reset alone. See [Imports and styles](/guide/usage).
- **SSR and Electron ready** — browser guards, deferred side effects and overlay targets that resolve per environment. See [Integrations](/guide/integrations).
- **Tested and documented** — real-browser E2E, mobile audits, component reports and a docs site generated from the same source.

## A glimpse

```ts
import { createUiloConfig } from '@uilo/kit-config';
import { openDialog } from '@uilo/kit-dialog';

const config = createUiloConfig({
  theme: 'dark',
  componentsDefault: {
    UButton: { props: { size: 'sm' } },
    UInput: { slots: { default: () => 'Search' } },
  },
});

openDialog({
  message: 'Saved',
  events: { confirm: () => console.log('confirmed') },
});
```

Declarative and imperative calls share the same props, events and slots. Theme, density and component defaults are set once and inherited by every scope below them.

## Packages

| Group       | What it contains                                                                    |
| ----------- | ----------------------------------------------------------------------------------- |
| Components  | Component packages organized by category in the [components overview](/components/) |
| Composables | Hooks for async actions, controllable state and stable ids                          |
| Functions   | Clipboard, canvas, env, i18n, location, overlay, script and units                   |
| Foundations | Tokens, styles, config and sub-component passthrough                                |

## Requirements

- Vue 3.5+
- TypeScript 5.7+ (optional)
- Current Chromium / WebKit
- SSR and Electron renderers

## Start here

1. [Install](/guide/installation) the aggregate package or a single component.
2. [Quick start](/guide/getting-started) a screen in a few lines.
3. [Integrate](/guide/integrations) Vite, Nuxt, Electron, or SSR.
4. Install the [AI agent skill](/guide/agent-skill) for coding agents (`npx skills sync`) or point them at `llms.txt`.
5. Browse [components](/components/) and open the [playground](/playground).

## Foundations

- [Design principles](/guide/design)
- [Design tokens](/guide/tokens)
- [Themes](/guide/theme)
- [Dark mode](/guide/dark-mode)
- [Layout and density](/guide/layout)
- [Icons and typography](/guide/icons-typography)

## Advanced

- [Configuration](/guide/config)
- [Internationalization](/guide/i18n)
- [Accessibility](/guide/accessibility)
- [Composition](/guide/composition)
- [Auto import](/guide/auto-import)
- [Versioning and migration](/guide/versioning)
