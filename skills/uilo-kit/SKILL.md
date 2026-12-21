---
name: uilo-kit
description: "Uilo Kit component and capability library: components, functions and composables. Use when building or editing pages, forms, tables, dialogs, navigation or styles in a project that uses @uilo/kit."
---

# uilo-kit component library skill

Uilo Kit component and capability library: components, functions and composables. Use when building or editing pages, forms, tables, dialogs, navigation or styles in a project that uses @uilo/kit.

## How to use

1. Read the index below to locate the resource file for a component or capability.
2. Open the referenced resource file for install, examples and API before writing code.
3. Import by package name in examples; prefer the aggregate package or a single package instead of copying implementations.
4. Consume `--uilo-*` design tokens only; use `px()` from `@uilo/kit-unit` for layout and font tokens for type.
5. Use component imperative or declarative APIs for overlays and dialogs; never use native browser dialogs.
6. Every file under `resources/` is a sub-skill with its own name and trigger description; load only the ones you need.

## Index

Docs site: https://uiloorg.github.io/kit/

### Basic

- resources/avatar.md — Image avatar with text fallback, sizes, shapes and presence.
- resources/badge.md — Status and category label with an optional dot.
- resources/button.md — Base action control with variants, sizes, loading and block layout.
- resources/button-group.md — Adjacent buttons sharing borders and corner radius.
- resources/icon.md — Icon container with consistent sizing and accessibility, bundling preset icons and supporting custom SVG slots.
- resources/link.md — Link for plain URLs and in-app routes (via kit-navigation), with active state, navigation guards and custom rendering.
- resources/tag.md — Lightweight category and status labels with semantic colors, sizes, closable and clickable states, and icons.
- resources/typography.md — Consistent sizes, line heights, tones, and truncation for headings, body text, captions, and code.

### Form

- resources/auto-complete.md — Type to suggest and select options with local or remote data, custom filtering, open on focus, first-item highlight, looping navigation, keyboard support, and a touch inline list.
- resources/calendar.md — A single-month date panel with single and range selection, min/max dates, disabled rules, week numbers, a date cell slot and full keyboard support.
- resources/cascader.md — Select one or more options level by level with highlighted search paths, hover or click expansion, tag collapse, lazy loading, custom fields, path separator, loading state, keyboard support, and mobile level tabs.
- resources/checkbox.md — Boolean selection control with indeterminate, readonly, sizes, native form attributes, label slot and disabled state.
- resources/checkbox-group.md — Manage a set of checkbox values with options, custom slots, select-all, min/max limits, and disabled states.
- resources/color-picker.md — Pick colors visually with a saturation panel, hue slider, hex input and presets.
- resources/date-picker.md — Pick a date, month, year or quarter with range selection, single-month range, custom formats, limits, clearing, a date cell slot and a touch bottom sheet.
- resources/date-time-picker.md — Combine a calendar and time columns in one panel to pick a date time, with step, limits, clearing and a touch segmented sheet.
- resources/form.md — Form container with unified field layout and native validation, submit, reset and invalid events.
- resources/form-field.md — Container combining label, hint, error and control.
- resources/input.md — Single-line text input with sizes, native attributes, invalid state, character count, clearable and prefix/suffix content.
- resources/input-number.md — Numeric input with configurable step, precision, bounds, alignment, validation, native form attributes and optional controls on one or both sides.
- resources/input-otp.md — One-time code input with autofill, formatting, boolean/character masking, per-character pattern constraints, indexed separators, per-cell accessible names, form submission and auto-submit when filled.
- resources/label.md — Label for a form field.
- resources/mentions.md — Mention input built on a textarea with multiple trigger prefixes, candidate filtering and query validation, whole-token deletion, keyboard selection, invalid/required states, custom slots and a touch inline list.
- resources/radio.md — A single radio option with controlled and uncontrolled state, readonly, required, sizes and button appearance.
- resources/radio-group.md — A group of mutually exclusive radio options with controlled and uncontrolled state, readonly, required, sizes, button appearance and custom options.
- resources/rate.md — Rate within a fixed scale with half values, read-only and disabled states, keyboard adjustment, and optional value display.
- resources/select.md — Custom dropdown select with local filter, remote search, multiple selection, tag creation, collapsed tags, keyboard navigation and accessibility attributes.
- resources/slider.md — Select a value along a continuous or discrete range with dual-thumb range selection, formatting, sizes and accessibility attributes.
- resources/switch.md — Immediate boolean switch with controlled and uncontrolled state, loading, async confirmation, sizes and native form attributes.
- resources/textarea.md — Multi-line text input with autosize, character count, sizes, native attributes and accessibility associations.
- resources/time-picker.md — Pick hours, minutes and seconds with step, limits, range selection, clearing and a touch bottom sheet.
- resources/transfer.md — Move options between two lists with search highlighting and custom filtering, optional select-all, one-way add, target ordering, error/warning states, panel footer slot and per-item add/remove actions on touch devices.
- resources/tree-select.md — Select one or more nodes from hierarchical data with search, path labels, check linkage, field mapping and a mobile panel.
- resources/upload.md — File picker and drop zone with controlled list, type/size/count validation, native attributes, auto-upload and preview events.

### Feedback

- resources/alert.md — Page-level semantic notice with icons, actions, dismissible lifecycle, filled/banner and centered layouts.
- resources/async-content.md — Orchestrates loading, success and error states for async pages or blocks.
- resources/loading-block.md — Centered loading block that does not lock scrolling or auto-dismiss, pairing well with async actions.
- resources/loading-overlay.md — Full-screen loading overlay with delay, minimum duration, scroll lock and an imperative API.
- resources/progress.md — Shows task completion progress with determinate/indeterminate, stripes and formatted text.
- resources/result.md — Displays empty, info, warning, error, success and loading states with one shared layout and action area.
- resources/skeleton.md — Placeholder skeleton while loading. Use the `@uilo/cli-skeleton` CLI plugin to generate shapes from a real page.
- resources/spinner.md — Indeterminate loading indicator.
- resources/toast.md — Briefly shows the result of an action with types, dismiss, hover pause, stacking and inline preview.

### Layout

- resources/app-shell.md — Page-level skeleton composed of header, aside, main and footer; stacks vertically when a header or footer is present, otherwise lays out horizontally.
- resources/aspect-ratio.md — Constrains content to a fixed aspect ratio; height follows the container width.
- resources/card.md — Content container with header, actions, cover, body and footer slots.
- resources/collapse.md — Group content into collapsible panels with accordion mode, controlled state, disabled items, and keyboard navigation.
- resources/divider.md — Separates content areas with text, line variants, alignment and spacing.
- resources/grid.md — 24-column responsive grid: rows control gutter, alignment and wrapping; columns control span, offset, push, pull, order and breakpoints.
- resources/splitter.md — Resizable split layout: horizontal or vertical panes with initial size, min/max limits, keyboard adjustment and nesting.
- resources/stack.md — Flex layout that arranges children in one direction.
- resources/sticky.md — Sticky container based on CSS sticky and IntersectionObserver with offset, z-index, scroll container and state events.
- resources/tabs.md — Switch between peer panels with controlled and uncontrolled modes, disabled items, sticky/card/icon types, show-all, scrollspy and keyboard navigation.
- resources/toolbar.md — Horizontal or vertical bar that holds actions.

### Navigation

- resources/breadcrumb.md — Shows the hierarchy path to the current page.
- resources/menu.md — Navigation menu with vertical/horizontal orientation, collapsed icon mode, disabled items and keyboard navigation.
- resources/pagination.md — Page navigation with layout composition, total count, page size selector, pager count, jump-to-page, plain/text/filled/outlined variants, circular buttons, simple mode and hide-on-single-page.
- resources/segmented.md — Switch quickly between a small set of mutually exclusive options with controlled state, sizes, block layout, disabled options, and arrow-key navigation.
- resources/steps.md — Show progress and status across a multi-step flow.

### Overlay

- resources/dialog.md — Modal dialog with sizes, backdrop and Escape dismissal, focus management and header/footer slots.
- resources/drawer.md — Panel sliding from any edge with custom sizes, modal toggle, header control, guarded close and full open/close events; mobile action sheets are a bottom drawer with a clickable list.
- resources/dropdown.md — Action menu expanded from a trigger with groups, keyboard navigation, custom content and list semantics.
- resources/image-viewer.md — Fullscreen image viewer with pinch and wheel zoom, rotate, swipe and keyboard navigation, dot/number indicators, Escape close, focus trap and restore, inline preview and reduced-motion support.
- resources/popconfirm.md — Confirm an action inline next to its trigger instead of a native confirm dialog, with danger, loading, controlled state, and custom actions.
- resources/popover.md — Floating panel triggered by click or hover.
- resources/popup.md — Popup primitive for mask, placement, transition, scroll lock and focus.
- resources/tooltip.md — Short hint on hover, focus or click with 12 placements, arrow, delays, controlled open state and automatic flipping.

### Data

- resources/carousel.md — Image carousel with autoplay, loop, indicators, arrows, hover pause and keyboard navigation; respects reduced motion.
- resources/countdown.md — Remaining or elapsed time from a target timestamp with days/hours/minutes/seconds, format placeholders, custom interval, start/pause and a finish event.
- resources/descriptions.md — Display read-only label-value pairs with columns, borders, horizontal or vertical layout, and column spans.
- resources/image.md — Image with placeholder and error fallback, fit modes, native lazy loading, native image attributes and a preview event (no built-in viewer).
- resources/list.md — Vertical content list with descriptions, icons, values, active item, keyboard support, loading skeletons, empty state and header/footer slots.
- resources/statistic.md — Highlight key metrics with grouping, precision, prefix/suffix, trend, and custom formatting.
- resources/table.md — Lightweight data table with column widths, alignment, truncation, sorting, row selection, sticky header, loading skeletons, empty states and custom cells.
- resources/timeline.md — Show events in chronological order with left, right, alternate layouts, reverse order, semantic node colors, and custom nodes.
- resources/tree.md — Hierarchical data with expand, select and check, parent-child linkage, keyboard navigation, empty state and custom nodes.

### Commons

- resources/kit-config.md — Global frontend configuration for Uilo: application config instances, provider scopes, component defaults, and built-in locale messages.
- resources/kit-style.md — Uilo base styles: loads design tokens and initializes Uilo components by default, with optional site-wide initialization.
- resources/kit-sub-components.md — Shared implementation for composite-component pass-through: merges "inner sub-component config" with the component's own props/events under fixed precedence.
- resources/kit-tokens.md — Uilo design tokens: colors, spacing, typography, radii, shadows, and theme variables exposed as CSS custom properties (`--uilo-*`).

### Functions

- resources/kit-canvas.md — Generic canvas and image helpers: load images, render images from a JSON config, export data URLs / Blobs, trigger downloads and draw to canvas. Poster templates and other business drawing stay out of this package.
- resources/kit-clipboard.md — Copy and read the system clipboard: prefers the async Clipboard API and falls back to a temporary textarea.
- resources/kit-env.md — Browser and container detection: mobile, iOS / Android, WeChat, Electron, standalone (PWA) and query params.
- resources/kit-i18n.md — Frontend runtime i18n: object access, ICU formatting and Vue integration. Server message packs and the generation CLI live in `@uilo/i18n`.
- resources/kit-navigation.md — A single navigation entry for Vue 3 apps: `push / replace / go / back / forward`, plugin pipeline, strategy routing and pass-through params.
- resources/kit-overlay.md — Overlay positioning and close behavior.
- resources/kit-script.md — Inject external scripts at runtime: deduplicates by URL, supports timeouts, `data-*` attributes and SRI.
- resources/kit-unit.md — Converts incoming sizes for the current responsive plan: layout uses `calc(n * var(--uilo-unit))` (1px by default) and typography uses `calc(n * var(--uilo-font-unit))` (0.0625rem by default); touch mode never changes layout units.

### Hooks

- resources/kit-use-async-action.md — Wraps an async click / submit action with concurrency deduplication and a `loading` state. It does not embed global toast or loading singletons.
- resources/kit-use-controllable-state.md — Unified controlled and uncontrolled state for `v-model` components.
- resources/kit-use-id.md — Generates stable, readable ids for `label` / `aria-*` associations.
