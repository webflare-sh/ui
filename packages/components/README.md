# Internal: Vue components

Workspace package used to build the Vue components that `@webflare/ui` exports.

This folder is **not** published to npm. Consume the design system as `@webflare/ui`.

```ts
import { Button } from '@webflare/ui'
import '@webflare/ui/style.css'
import './assets/css/global.css'
```

In the app's global CSS, put `@import "@ui-sdk/core/layer.css";` before the Panda layer order. The package stylesheet contains only icons.

Component styles are `cva` / `sva` definitions in each component's `styles.ts`. Components import `styled-system/css`, which the build rewrites to `@webflare/ui/css`.

Install Vue and Panda CSS along with both UI SDK peers, `@ui-sdk/vue` and `@ui-sdk/core`, pinned to `0.1.0-beta.26`. UI SDK handles Carousel and Progress, including their calculated inline styles. Follow the [0.2.x to 1.0.0 upgrade guide](../../.agents/skills/ui-sdk-migration/SKILL.md) to replace Reka UI and update component usage.

The public composables are `useCarousel`, `useField` and `useFormData`. Visible content props render trusted HTML. Sanitize untrusted strings in the app or use slot interpolation for escaped text. Keep accessibility attributes plain. See the [1.0 migration guide](../../.agents/skills/webflare-ui-1.0-migration/SKILL.md) for all component changes.

See the [root README](../../README.md) for install, Panda config, and publishing.
