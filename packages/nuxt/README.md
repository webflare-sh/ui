# Internal: Nuxt module

Workspace package used to build the Nuxt module that `@webflare/ui/nuxt` exports.

This folder is **not** published to npm. Consume the design system as `@webflare/ui`.

```ts
export default defineNuxtConfig({
  modules: ['@webflare/ui/nuxt'],
  css: ['~/assets/css/global.css'],
  postcss: {
    plugins: {
      '@pandacss/dev/postcss': {},
    },
  },
})
```

```ts
import { defineConfig } from '@pandacss/dev'

export default defineConfig({
  preflight: true,
  designSystem: '@webflare/ui',
  include: [
    './app/**/*.{js,ts,vue}',
  ],
  outdir: 'styled-system',
})
```

The module auto-imports Vue components. It does **not** generate Panda CSS. In your global CSS, put `@import "@ui-sdk/core/layer.css";` before `@layer reset, base, tokens, recipes, utilities;`. In `dev`, the module warns if `@webflare/ui/panda/lib.json` cannot be resolved or PostCSS is missing `@pandacss/dev/postcss`.

For 0.3.0, install Vue and Panda CSS along with both UI SDK peers, `@ui-sdk/vue` and `@ui-sdk/core`, pinned to `0.1.0-beta.26`. UI SDK handles Carousel and Progress, including their calculated inline styles. See the [migration guide](../../.agents/skills/ui-sdk-migration/SKILL.md) for the removed peer and API changes.

See the [root README](../../README.md) for the full consumer setup.
