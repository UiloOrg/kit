# Design principles

Uilo Kit targets dense desktop interfaces. Every component follows the same trade-offs so the product keeps one visual language.

## Desktop first

13px body text, 28 / 32 / 36px controls, and a 4px spacing base. Density comes before decorative whitespace, without sacrificing hit areas or readability.

## Neutral surfaces, one accent

Surfaces are neutral; `--uilo-color-action-primary` is the only accent. Semantic colors are reserved for state (success, warning, danger, info), never decoration.

## Layered tokens

Values flow from primitive to semantic to component. Components consume semantic tokens only; themes, brands, and scoped overrides happen at the token layer, not through component selectors.

```css
[data-brand='acme'] {
  --uilo-color-action-primary: oklch(0.55 0.21 262);
}
```

## Accessible by default

Visible focus, keyboard paths, semantic ARIA, contrast, and `prefers-reduced-motion`. Components provide structure and density; apps provide copy and page semantics.

## Independent packages

Each component ships as its own package and can be installed and upgraded separately. `@uilo/kit` only re-exports.

## Next

- [Design tokens](/guide/tokens)
- [Themes](/guide/theme)
- [Layout and density](/guide/layout)
- [Accessibility](/guide/accessibility)
