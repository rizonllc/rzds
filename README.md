# rzds

Rizon design system: React Aria components styled with Tailwind, shipped as TypeScript source.

## Use it in a project

```sh
bun add github:rizonllc/rzds
```

Pin a release with `github:rizonllc/rzds#v0.1.0`.

```tsx
import { Button } from "@rizonllc/rzds/button";
import { focusRing, tv } from "@rizonllc/rzds/lib";
```

Each component is exported by file name from `src/components`.

## Requirements

- React 19, with a bundler that compiles TypeScript from `node_modules` (Vite and Astro do).
- Tailwind v4, with the package added as a source so its classes are generated:

```css
@source "../node_modules/@rizonllc/rzds/src";
```

- The theme tokens the components use (`primary`, `muted`, and so on) defined in the consuming project.

## Develop

```sh
bun install
bun run check
```

Release by bumping `version`, tagging `vX.Y.Z` and pushing the tag.
