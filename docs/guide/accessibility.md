# Accessibility

Accessibility is a component default, but page semantics and copy remain the app's responsibility.

## Focus and keyboard

- Every interactive element has a visible focus ring: `--uilo-focus-ring-width` + `--uilo-color-focus-ring`.
- Overlays close on `Esc` and restore focus to the trigger.
- Composite widgets (pagination, tree, menu) use native `button`, preserving tab order and Enter/Space activation.

## Semantics and names

Components emit roles and ARIA attributes for their context:

| Context      | Behavior                                          |
| ------------ | ------------------------------------------------- |
| Dialog       | `role="dialog"` + `aria-modal` + title or `label` |
| Status       | `role="alert"` / `role="status"` + `aria-live`    |
| Navigation   | `nav` / `role="tree"` + `aria-label`              |
| Current page | `aria-current="page"`                             |
| Busy         | `aria-busy`                                       |

Apps must also:

- pass `label` for icon-only buttons;
- pass `label` for dialogs without a visible title;
- associate inputs with a `label` (`id` + `for`);
- avoid color-only state; add text or an icon.

## Built-in copy

Close, clear, empty text, pagination, and tree expand/collapse follow the locale package, Chinese by default:

```ts
import { createUiloConfig, enUS } from '@uilo/kit-config';

const config = createUiloConfig({ locale: enUS, localeName: 'en-US' });
app.use(config);
```

Explicit props such as `clear-label` and `prev-label` always win.

## Motion and contrast

Duration tokens collapse under `prefers-reduced-motion: reduce`; semantic colors and text colors come from the same token set, meeting default body contrast. Verify contrast when you replace brand colors.

## Verification

- Walk key flows with the keyboard only;
- check names and state announcements with a screen reader;
- scan pages with axe or similar;
- test dark mode and 200% zoom for overflow and focus visibility.
