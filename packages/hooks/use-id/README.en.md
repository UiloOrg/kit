# @uilo/kit-use-id

Generates stable, readable ids for `label` / `aria-*` associations.

## Install

```bash
pnpm add @uilo/kit-use-id
```

## Usage

```ts
import { useId } from '@uilo/kit-use-id';

const id = useId(); // uilo-1
const fieldId = useId('field'); // field-2
```

- Stable within a component instance; does not change on re-render.
- Default prefix is `uilo`; a custom prefix can be passed.
- Requires Vue 3.5+; no extra runtime dependency.
