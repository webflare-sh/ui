# @webflare/ui

Webflare design system. This package ships ES modules only. Use ESM imports for the following entry points.

| Import | What you get |
| --- | --- |
| `@webflare/ui` / `@webflare/ui/components` | Vue 3 UI components |
| `@webflare/ui/design-preset` / `@webflare/ui/preset` | Panda CSS preset (token-only consumers; not used with `designSystem`) |
| `@webflare/ui/nuxt` | Nuxt module |
| `@webflare/ui/vue/*` | Per-component Vue entries (for example `@webflare/ui/vue/Button`) |
| `@webflare/ui/style.css` | Iconify stylesheet only |

This library does **not** ship compiled Panda CSS. Consuming apps depend on `@pandacss/dev`, keep their own `panda.config.ts`, and set `designSystem: '@webflare/ui'`. `panda lib` writes `@webflare/ui/panda/*` (`lib.json`, `preset.mjs`, `buildinfo.json`) and the generated `./css`, `./tokens`, `./types`, … subpaths. Do not hand-edit those generated exports.

## Install

The upcoming 0.3.0 release uses UI SDK for interactive components, including Carousel and Progress, and removes the Reka UI dependency. The published 0.2.0 release predates these changes. Keep `vue` and `@pandacss/dev` installed. Both `@ui-sdk/vue` and `@ui-sdk/core` are required peers pinned to `0.1.0-beta.26`. See the [migration skill](.agents/skills/ui-sdk-migration/SKILL.md) for upgrade steps.

`@pandacss/preset-base` is a normal dependency: `panda lib` inlines it into the design-system preset, so apps that set `designSystem: '@webflare/ui'` do not install it. `nuxt` and `@nuxt/kit` are optional and only needed for `@webflare/ui/nuxt` (a Nuxt app already provides both).

**Nuxt**

```bash
bun add @webflare/ui @pandacss/dev
bun add --exact @ui-sdk/vue@0.1.0-beta.26 @ui-sdk/core@0.1.0-beta.26
```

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

For both Nuxt and Vue, import the SDK foundation first in your global stylesheet, before the Panda layer order. The SDK can also inject runtime styles. If your app enforces a style nonce, set `<meta property="csp-nonce" nonce="...">` in the page head with the nonce for that request.

```css
/* assets/css/global.css */
@import "@ui-sdk/core/layer.css";

@layer reset, base, tokens, recipes, utilities;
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

Do not add `@webflare/ui/preset`, `@webflare/ui/design-preset`, or `@webflare/ui` to `presets` / `include`. `designSystem` already loads the theme and component styles. Listing the package in `include` errors with `design_system_in_include`.

Components are auto-imported with a `Wf` prefix (`WfButton`, `WfAlertRoot`, `WfCardRoot`, …).

**Vue (Vite)**

```bash
bun add @webflare/ui vue @pandacss/dev
bun add --exact @ui-sdk/vue@0.1.0-beta.26 @ui-sdk/core@0.1.0-beta.26
```

```ts
// main.ts
import '@webflare/ui/style.css'
import './assets/css/global.css'
```

`@webflare/ui` registers nothing globally (it has no `app.use()` plugin). Use the components in one of two ways:

- **Auto-import with the `Wf` prefix**, the same tags as in Nuxt (`<WfButton>`, `<WfCardRoot>`, …). Add [`unplugin-vue-components`](https://github.com/unplugin/unplugin-vue-components) with the Webflare resolver. Each tag compiles to a named import from `@webflare/ui`. Pass `WebflareResolver({ prefix: 'Acme' })` for another prefix, or `{ prefix: '' }` for the bare names (`<Button>`, `<CardRoot>`).

  ```ts
  // vite.config.ts
  import { defineConfig } from 'vite'
  import vue from '@vitejs/plugin-vue'
  import Components from 'unplugin-vue-components/vite'
  import WebflareResolver from '@webflare/ui/resolver'

  export default defineConfig({
    plugins: [vue(), Components({ resolvers: [WebflareResolver()] })],
  })
  ```

- **Import what you use:**

  ```vue
  <script setup lang="ts">
  import { Button, CardRoot } from '@webflare/ui'
  </script>
  ```

```ts
import { defineConfig } from '@pandacss/dev'

export default defineConfig({
  preflight: true,
  designSystem: '@webflare/ui',
  include: [
    './src/**/*.{js,ts,vue}',
  ],
  outdir: 'styled-system',
})
```

You can also import from `@webflare/ui/components` if you want the subpath to be explicit.

`createInjectionKey` is exported from `@webflare/ui` but is not auto-imported by the Nuxt module.

## Styling components

Component styles are atomic Panda classes from `cva` / `sva` definitions inside the package. They reach the app through `designSystem: '@webflare/ui'`; Panda generates every variant of each definition, so the app does not need to render a variant for its CSS to exist.

**Per-instance overrides.** Every component takes a `css` prop: style objects keyed by slot, where `root` is always the outermost element. Wrap each value in `css.raw()` from the app's own `styled-system/css`. Panda only generates CSS for objects it can see at build time; a bare object literal compiles but produces no CSS.

```vue
<script setup lang="ts">
import { css } from 'styled-system/css'
</script>

<template>
  <WfAlertRoot
    :messages="messages"
    :css="{ root: css.raw({ maxWidth: 'md' }), title: css.raw({ fontSize: 'xl' }) }"
  />
</template>
```

The component merges the override into its own style object before generating classes, so an overridden property gets one class and the override wins.

**Color modes.** Light is the default. Dark applies inside an element with the `.dark` class and when the OS prefers dark (`prefers-color-scheme: dark`). Put `class="dark"` on `<html>`, any container, or a component's own root to switch that element and its subtree. There is no class that forces light while the OS prefers dark.

**Semantic colors.** Use the roles instead of raw shades; they switch between the modes on their own, so app styles rarely need a mode condition:

| Role | Use |
| --- | --- |
| `primary`, `primary-pale` | Brand color (the same in both modes) and its pale fill |
| `neutral`, `neutral.inverse`, `neutral.light`, `neutral.subtle` | Text, text on an inverted fill, quiet text, quiet neutral fill |
| `surface`, `surface.raised`, `surface-muted` | Page and field background, panels, muted sections |
| `border`, `border.hover`, `border.subtle`, `border.card` | Field borders, hovered fields, dividers, card and tab bar borders |
| `muted`, `text.muted` | Secondary copy |
| `text.placeholder` | Placeholder text and quiet icons inside a field |
| `loader.track` | Ring of the loader behind the brand arc |
| `input-border`, `input-bg`, `input-disabled-bg`, `input-color` | Form fields |
| `accent-subtle`, `accent-border`, `accent-text` | Brand-tinted highlights |
| `danger`, `success`, `warning`, `info` (with `.subtle`, `.subtle.light`, `.text`) | Status |

When an app style does need a mode condition, write the same dark value under both `_dark` and `_osDark`:

```ts
css({ bg: { base: 'grey.100', _dark: 'grey.800', _osDark: 'grey.800' } })
```

For transparency, use the opacity modifier on a color token (`black/10`, `primary/30`).

## Progress and Carousel

`ProgressRoot` is the progressbar and contains an optional value above the track. Pass `modelValue` and `max` for a determinate bar, or omit the value while progress is unknown. Use `getValueLabel` for the accessible name and `getValueText` for the value description. The visible percentage still rounds to an integer. UI SDK writes the fractional fill width inline.

`CarouselRoot` wraps `CarouselItem` slides in a scrolling viewport and a flex container. Give the root an `aria-label`. Place `CarouselNavigation`, `CarouselIndicators` or `CarouselPlayToggle` in the `carousel-before` or `carousel-after` slots. Pages start at 1. Set `slidesPerPage` to a number or `'auto'` and size items with `css.root.flex`. To place controls outside the root, create a controller with `useCarousel()` and pass it to the root and controls.

Progress and Carousel depend on SDK-calculated inline styles, including during SSR. Check your app’s style attribute policy when upgrading. The [migration skill](.agents/skills/ui-sdk-migration/SKILL.md) lists the selector, slot and composable changes.

## Button clicks

A Button click handler receives the native MouseEvent and SDK action details (`{ source }`). Return a Promise from the handler to block repeated presses until it settles. For example, `<WfButton label="Save" @click="save" />` stays pending while an async `save` runs. For an async form submit handler, manage `disabled` in the form.

## Text and HTML content

Content props render as **HTML** (`v-html`): `Button` `label`, `CardHeader` `title` / `subtitle`, `HeroLead` `headline` / `description`, list items and `PricingCard` features, accordion item `title` / `content`, tab labels, `FlyoutRoot` `label`, and field `message` / `error`. Markup such as `Build <mark>faster</mark>` works as written.

The library does not sanitize these strings. **The app is responsible**: sanitize anything that can contain user input, server responses (including validation messages), CMS content, or external translations before passing it, for example with [DOMPurify](https://github.com/cure53/DOMPurify). Where a component has a slot for the same content (`CardHeader` `#title` / `#subtitle`, `HeroLead` `#headline` / `#description`, `AccordionRoot` `#content`, `ListItem` and `TabItem` default slots, `FlyoutRoot` `#trigger-label`), text passed through the slot is escaped by Vue. `Button` `label`, accordion item `title`, and field `message` / `error` have no slot; sanitize those strings.

## Component names

Nuxt auto-imports Vue components with a `Wf` prefix (`WfButton`, `WfAlertRoot`, `WfCardRoot`) as named exports of `@webflare/ui`. Per-component files remain available at `@webflare/ui/vue/*` for direct imports (for example `@webflare/ui/vue/Button`).

Nuxt tags, the Vue resolver, and `@webflare/ui/vue/*` use the same canonical names:

| Pattern | Examples |
| --- | --- |
| Standalone | `Button`, `Loader` (`WfButton`, `WfLoader`) |
| Named roots / parts | `AlertRoot`, `BadgeRoot`, `TabRoot`, `CardRoot`, `CardBody`, `TabItem` |
| Namespace object (`Card.Root`) | `Accordion`, `Alert`, `Badge`, `Card`, `Carousel`, `Dialog`, `Field`, `Flyout`, `Form`, `Hero`, `List`, `PricingCard`, `Progress`, `Switch`, `Tab` |

`Alert.Root` is the same component as named `AlertRoot`. There is no `WfAlert` / `WfBadge` / `WfTab` alias. Form controls are `Field.*` / `WfField*` — `Control*` is not a public export.

## Fonts

The preset defines `fonts.sans`, `fonts.serif`, and `fonts.mono`. `fonts.sans` is **Figtree**, then the system sans (`ui-sans-serif, system-ui, sans-serif`, plus emoji fonts). `fonts.serif` and `fonts.mono` are those same system stacks. Semantic `fonts.body` aliases `fonts.sans`.

The npm package does not include font files. Load the Figtree **variable** face so intermediate weights (450, 750) resolve. [Fontsource](https://fontsource.org/fonts/figtree) is one way:

```bash
bun add @fontsource-variable/figtree
```

```css
@import '@fontsource-variable/figtree';
```

Self-hosting works the same way. Figtree is under the [SIL Open Font License](https://openfontlicense.org/). The `@font-face` `font-family` must be `Figtree`.

`Button`, text inputs, textareas, and select triggers set `font-family: inherit`, so they follow the document face when preflight is off. With preflight on, Panda's reset already sets `font: inherit` on those controls. Preflight sets the document face to `--global-font-body`, which falls back to Panda's built-in system stack. It does not apply `fonts.sans` on its own. Point the document at the sans token:

```ts
globalCss: {
  html: {
    fontFamily: 'sans',
  },
},
```

Until the face is loaded, `fonts.sans` falls through to the system sans.

## Development

Development requires Bun >= 1.4.0. Use the version pinned in `package.json` for the workspace and CI. Keep Node available for CLI tools with Node shebangs and the consumer runtime checks. Applications consuming the package do not need Bun.

Internal package names (`@webflare/design-preset`, `@webflare/ui-components`, `@webflare/ui-nuxt`) stay private and are not published.

```bash
bun install --frozen-lockfile
bun run build
bun run typecheck
bun run test
bun run dev:nuxt
```

`bun run build` and `bun run dev:nuxt` link the root package at `node_modules/@webflare/ui` and run `panda lib`, so the playground can set `designSystem: '@webflare/ui'` the same way consumers do.

See `AGENTS.md` for lint, test, and package scripts.

The Panda CSS migration skill lives in the git repository (not in the npm tarball). Use [`.agents/skills/panda-v2-migration/SKILL.md`](.agents/skills/panda-v2-migration/SKILL.md) for an app that is still on Panda CSS 1.x, still lists `panda.buildinfo.json` in `include`, or still adds the preset by hand instead of setting `designSystem: '@webflare/ui'`.

## Publishing

Publish the root package only. The GitHub Action uses [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/) (OIDC) in the `npm-publish` environment. There is no `NPM_TOKEN`.

`prepublishOnly` runs `bun run build`. The Action already builds and tests with Bun, then runs `npm publish --ignore-scripts` so that script does not rebuild. `bun publish` cannot authenticate with OIDC.

The Action runs on a published GitHub Release or a manual start, and only from the tag `<version>` that matches `package.json`. Tags have no `v` prefix.

### First publish (0.1.0)

Trusted publishing can only be attached to a package that already exists, so 0.1.0 is published by hand.

1. `npm login` in a browser session (interactive 2FA). Do not create a bypass-2FA granular token.
2. Tag `0.1.0` on the release commit, then from a clean checkout of that tag:

```bash
bun install --frozen-lockfile
bun run build
bun run test
npm publish --access public --ignore-scripts
```

3. The GitHub Release uses tag `0.1.0` on the published commit `8ac428b`. Publishing it runs the workflow stored on that commit, which still expects a `v` prefix and would publish again. Disable **Publish to npm** before publishing the release, then enable it again.
4. On npmjs.com → `@webflare/ui` → Settings → Trusted Publisher → GitHub Actions:
   - Organization or user: `webflare-sh`
   - Repository: `ui`
   - Workflow filename: `publish.yml` (filename only, including `.yml`)
   - Environment name: `npm-publish`
   - Allowed actions: `npm publish`

### Later publishes

Bump the version in all four `package.json` files and run `bun run changelog`. It adds the entry generated from the previous `X.Y.Z` release tag. Run it from a full clone: in a shallow clone it stops with git's error and asks for `git fetch --unshallow --tags`. After the pull request is merged, tag `<version>` on `master` and publish a GitHub Release for that tag (or start the **Publish to npm** Action from the tag). After the first OIDC publish succeeds, you can set the package to require 2FA and disallow tokens.
