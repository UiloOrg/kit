# Layout and density

Uilo Kit targets dense desktop interfaces. Layout primitives and spacing come from the same token scale as the components.

<PackageDocLink
  title="App shell structure and API"
  href="/components/app-shell"
  description="Full examples, direction, and collapse behavior live in the component docs."
/>

## Density

| Element      | Value      |
| ------------ | ---------- |
| Body text    | 13px / 1.5 |
| Controls sm  | 28px       |
| Controls md  | 32px       |
| Controls lg  | 36px       |
| Touch target | 44px       |

Use `sm` in toolbars and tables, `md` by default, `lg` for primary forms. Do not mix more than two control sizes in one region.

## Spacing

The scale is `4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64`. Prefer `gap` over margins.

| Context              | Spacing |
| -------------------- | ------- |
| Inline icon and text | 8       |
| Form field gap       | 16      |
| Card padding         | 16 / 24 |
| Section gap          | 32 / 48 |
| Page padding         | 24 / 32 |

## Page shell

The app shell is built from `UAppShell`, `UAppHeader`, `UAppAside`, and `UAppMain`. See the [component docs](/components/app-shell) for the full structure, examples, and API.

## Content width

| Surface          | Width            |
| ---------------- | ---------------- |
| Settings panel   | 560 / 720px      |
| Documentation    | 760px text width |
| Full application | 1200 / 1440px    |

Sidebars use 240 or 280px. Keep a 24–32px content padding and let the layout collapse to one column below 960px.

## Responsive rules

- Collapse navigation before shrinking content.
- Keep tables scrollable instead of squeezing columns.
- Stack form actions below 640px.
- Never shrink controls below 28px on desktop or 44px touch targets on mobile.

## Next

- [Design tokens](/guide/tokens)
- [Icons and typography](/guide/icons-typography)
- [Composition](/guide/composition)

<script setup>
import PackageDocLink from '../.vitepress/components/PackageDocLink.vue';
</script>
