# Dark mode

Dark mode is a token remapping, not a second set of component styles. Switching the theme changes `data-theme` on the document root.

## Visual comparison

<ModeCompare
  light-label="Light mode"
  dark-label="Dark mode"
  caption="The same real components rendered in light and dark mode."
/>

## Preferences

| Value    | Behavior                                             |
| -------- | ---------------------------------------------------- |
| `light`  | Always light                                         |
| `dark`   | Always dark                                          |
| `system` | Follows `prefers-color-scheme` and updates on change |

## Switch at runtime

```ts
import { setTheme } from '@uilo/kit-tokens';

const dispose = setTheme('system', { persistKey: 'uilo-theme' });

// Later: switch explicitly
setTheme('dark');

// Stop following the system preference
dispose();
```

With `persistKey`, the preference is stored in `localStorage` and restored on the next visit.

## Configure through the provider

```ts
import { UiloConfigProvider } from '@uilo/kit-config';

app.use(UiloConfigProvider, {
  config: { theme: 'system', localeName: 'zh-CN' },
});
```

The provider value is the initial preference; `setTheme` updates it at runtime.

## Avoid the first-paint flash

Set `data-theme` inline before the app script, in the document head:

```html
<script>
  const saved = localStorage.getItem('uilo-theme');
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme =
    saved === 'system' || !saved ? (dark ? 'dark' : 'light') : saved;
</script>
```

In SSR, render the same attribute on the server so the first HTML already carries the preference.

## Electron and multiple windows

- Store the preference in the renderer unless windows must stay in sync.
- When syncing windows, send the value from the main process and call `setTheme` in each renderer.
- Keep the overlay container on the app root so dark surfaces cover dialogs and dropdowns.

## Verify

- No flash or layout shift on first paint.
- Text, borders, and focus rings meet contrast in both themes.
- Overlays, disabled states, and skeleton screens use the dark remapping.
- `prefers-reduced-motion` still collapses transitions.

## Next

- [Themes](/guide/theme)
- [Design tokens](/guide/tokens)
- [Integrations](/guide/integrations)

<script setup>
import ModeCompare from '../.vitepress/components/ModeCompare.vue';
</script>
