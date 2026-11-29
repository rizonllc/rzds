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

## Theme

`theme.css` holds the shared design tokens (colours, radius, fonts, dark mode), the React Aria Tailwind plugin and the animations the components use. It also registers the components as a Tailwind source, so no `@source` line is needed. Import it after Tailwind in your global stylesheet:

```css
@import "tailwindcss";
@import "@rizonllc/rzds/theme.css";
```

Project-specific styles go after it. Override a token by redefining it after the import:

```css
:root {
  --primary: #0057ff;
}
```

Load the Geist fonts (`@fontsource-variable/geist` and `@fontsource-variable/geist-mono`) in the project; the theme refers to them by family name.

## Requirements

- React 19 and Tailwind v4.
- A bundler that compiles TypeScript from `node_modules` (Vite and Astro do).

## Develop

```sh
bun install
bun run check
```

Release by bumping `version`, tagging `vX.Y.Z` and pushing the tag.
