# @webflare/ui

Webflare design system. This package ships ES modules only. Use ESM imports for the following entry points.

| Import | What you get |
| --- | --- |
| `@webflare/ui` | Vue 3 UI components |
| `@webflare/ui/design-preset` | Panda CSS preset (token-only consumers; not used with `designSystem`) |
| `@webflare/ui/nuxt` | Nuxt module |
| `@webflare/ui/resolver` | Vue component resolver |
| `@webflare/ui/nuxt-entries.json`, `@webflare/ui/package.json` | Registration and package metadata |
| `@webflare/ui/vue/*` | Per-component Vue entries (for example `@webflare/ui/vue/Button`) |
| `@webflare/ui/style.css` | Iconify stylesheet only |

This library does **not** ship compiled Panda CSS. Consuming apps depend on `@pandacss/dev`, keep their own `panda.config.ts`, and set `designSystem: '@webflare/ui'`. `panda lib` writes `@webflare/ui/panda/*` (`lib.json`, `preset.mjs`, `buildinfo.json`) and the generated `./css`, `./tokens`, `./types`, … subpaths. Do not hand-edit those generated exports.

## Install

Webflare UI 1.0.0 uses UI SDK in place of Reka UI. Keep Vue `^3.5.44` and `@pandacss/dev` `^2.8.0` installed. TypeScript is an optional peer (`^5.9.3 || ^6.0.0`). For upgrades, start with the [0.2.x to 1.0.0 migration guide](.agents/skills/ui-sdk-migration/SKILL.md).

**SDK beta compatibility.** Both `@ui-sdk/vue` and `@ui-sdk/core` are required external peers. Pin both to exactly `0.1.0-beta.26`. The app and library share the SDK controller, event types and styles. We upgrade the pair only in dedicated dependency changes verified against packed Vue, Panda and Nuxt consumers, with checks for types, SSR, interactions, accessibility and generated CSS.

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

Do not add `@webflare/ui/design-preset`, or `@webflare/ui` to `presets` / `include`. `designSystem` already loads the theme and component styles. Listing the package in `include` errors with `design_system_in_include`.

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

## Styling components

Component styles are atomic Panda classes from `cva` / `sva` definitions inside the package. They reach the app through `designSystem: '@webflare/ui'`; Panda generates every variant of each definition, so the app does not need to render a variant for its CSS to exist.

**Per-instance overrides.** Every visual component takes a typed `css` map. Use `root` for the outer element. Dialog has separate `overlay` and `content` surfaces. Tab uses `list` for its inner tablist. FieldSwitch and FieldUrl use `group` for their inner wrappers. PricingCardBody applies `root` to its built-in list. A replacement slot owns its own markup. Wrap each value in `css.raw()` from the app's own `styled-system/css`. Panda only generates CSS for objects it can see at build time; a bare object literal compiles but produces no CSS.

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

The component merges the override into its own style object before generating classes, so an overridden property gets one class and the override wins. This includes common equivalents such as `bg`, `bgColor` and `backgroundColor`, `px` and `paddingInline`, `mx` and `marginInline`, and `insetX` and `insetInline`.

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

`ProgressRoot` is the progressbar and contains an optional value above the track. Pass `value` and `max` for a determinate bar, or omit the value while progress is unknown. Use `getValueLabel` for the accessible name and `getValueText` for the value description. Both the default and value slots receive `{ value, max, percentage }`. The value is clamped to 0…max or null for indeterminate progress. Invalid maxima become 100. Percentage rounds to an integer and is zero for indeterminate progress. UI SDK writes the fractional fill width inline.

`CarouselRoot` wraps `CarouselItem` slides in a scrolling viewport and a flex container. Give the root an `aria-label`. Place `CarouselNavigation`, `CarouselIndicators` or `CarouselPlayToggle` in the `before` or `after` slots. Pages start at 1. Set `slidesPerPage` to a number or `'auto'` and size items with `css.root.flex`. To place controls outside the root, create a controller with `useCarousel()` and pass it to the root and controls.

The stable carousel API includes the actions and computed state from `useCarousel()` and the controller connection to the root and controls. The controller itself follows the pinned SDK for direct interoperability. Webflare exports `CarouselPageChangeDetails` and `CarouselPlayingChangeDetails` for the second argument of the corresponding events. They preserve reason, source, optional event, cancel() and canceled.

Progress and Carousel depend on SDK-calculated inline styles, including during SSR. Check your app’s style attribute policy when upgrading. The [migration guide](.agents/skills/ui-sdk-migration/SKILL.md) lists the selector, slot and composable changes.

## Controls and composition

- Button renders a native anchor for a nonempty `href`. The default slot replaces the label and preserves the icon. The label still supplies a plain tooltip.
- Alert uses `borderRadius` for corners. Card keeps `borderSize` for width. Alert emits `dismiss` and the parent hides it. The default `dismissLabel` is “Dismiss alert”.
- FlyoutRoot and FlyoutDropdown use logical `align` (start by default, or end). Pass icon names without a class prefix. Visible trigger content supplies the accessible name unless you provide `ariaLabel`.
- ListItem shows the state icon by default. Use false to hide it or a name for a custom icon. HeroLead, PricingCardHeader and CarouselRoot use `before` and `after` slots.
- TabRoot with `modelValue` always displays the parent selection. Use `defaultValue` alone for local state. A selection request emits `update:modelValue` and `change`. The latter includes the requested value and a direction (prev or next) when both positions are known in DOM order, including slotted items.
- FormPrompt submits natively after validation. The `action`, `id` and `name` props are optional. Use `@submit.prevent` for JavaScript handling and read the native SubmitEvent’s currentTarget during the handler. The uncontrolled textarea is named `message`. Use `useFormData(form).getValues()` for a FormValues record with the last string or File per name. Use `getFormData()` to retain repeated values.

## Button clicks

A Button click handler receives the native MouseEvent and SDK action details (`{ source }`). Return a Promise from the handler to block repeated presses until it settles. For example, `<WfButton label="Save" @click="save" />` stays pending while an async `save` runs. For an async form submit handler, manage `disabled` in the form.

## Text and HTML content

Visible content props render as **trusted HTML** with `v-html`. The consuming app must sanitize untrusted input, including server errors, CMS text and translations. Use Vue interpolation in a slot to escape text, or supply reactive markup in that slot. For example, `<WfButton>{{ userText }}</WfButton>` displays literal text.

| Content | Slot alternative |
| --- | --- |
| Accordion item title and content | `#title` and `#content` receive the item |
| Alert message title and description | `#title` and `#description` receive message and index |
| Badge, Switch and composed Field labels | `#label` (label prop optional) |
| Button and TabItem labels, ListItem content | Default slot |
| CardHeader and PricingCardHeader title and subtitle | `#title` and `#subtitle` |
| PricingCard price, badge and features | Pricing `#price`, Badge and Body default slots |
| Dialog title and description | `#title` and `#description` |
| Hero headline and description | `#headline` and `#description` |
| Flyout label | `#trigger-label` |
| Field helper and error, Select and RadioGroup options | `#message`, `#error`, `#option="{ option }"` |
| FieldLabel, FieldMessage, FieldError | Default slot |
| Carousel navigation labels | `#action-prev` and `#action-next` |

An error slot marks the field invalid. Put `v-if` on the slot for conditional errors. Accessible names and attribute values such as `aria-label`, `placeholder` and `title` take plain text. This includes Loader status, FormPrompt hints, Progress callbacks and dismiss or close labels. Form values and URL protocols remain data. Button tooltips and Carousel navigation names derive plain text from labels.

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

Development requires Bun >= 1.4.0. Use the `packageManager` pin (`bun@1.4.4`) for the workspace and CI. Keep Node available for CLI tools with Node shebangs and the consumer runtime checks. Applications consuming the package do not need Bun.

Internal package names (`@webflare/design-preset`, `@webflare/ui-components`, `@webflare/ui-nuxt`) stay private and are not published.

```bash
bun install --frozen-lockfile
bun run build
bun run test
```

`bun run build` links the root package at `node_modules/@webflare/ui`, builds the preset, components and Nuxt module, assembles a clean `dist/` once, then runs `panda:lib`. The build checks preset and component types. Use `bun run typecheck` for those checks alone and `bun run typecheck:scripts` for the root scripts, repository tests and preset tests.

- `build:preset`, `build:components` and `build:nuxt` update only their workspace outputs. Run `bun run link:package` before a standalone Nuxt build so it can read the package version.
- `bun run watch:preset` and `bun run dev:components` work after install. The latter serves library modules with Vite.
- Run `bun run dev:docs` after install for visual development. The docs load workspace sources directly, so edits to Vue components, Panda styles and token values update the open page without a package build. Restart the dev server to refresh the token gallery's generated values.
- Run `bun run build` before `bun run verify:docs` or `bun run generate:docs`. Both use the assembled package.
- `bun run test` runs the component, preset, repository and Nuxt suites. Run `bun run test:repo` for the repository checks and packed consumers alone.

See `AGENTS.md` for lint, test, and package scripts.

The Panda CSS migration skill lives in the git repository (not in the npm tarball). Use [`.agents/skills/panda-v2-migration/SKILL.md`](.agents/skills/panda-v2-migration/SKILL.md) for an app that is still on Panda CSS 1.x, still lists `panda.buildinfo.json` in `include`, or still adds the preset by hand instead of setting `designSystem: '@webflare/ui'`.

## Publishing

Publish the root package only. The GitHub Action uses [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/) (OIDC) in the `npm-publish` environment. There is no `NPM_TOKEN`.

`prepublishOnly` runs `bun run build`. The Action already builds and tests with Bun, then runs `npm publish --ignore-scripts` so that script does not rebuild. `bun publish` cannot authenticate with OIDC.

The Action runs on a published GitHub Release or a manual start, and only from the tag `<version>` that matches `package.json`. Tags have no `v` prefix.

1. Bump the root, components, Nuxt and preset versions together. Run `bun install` to update `bun.lock`.
2. Run `bun run changelog` from a full clone with release tags, then review the generated entry for breaking changes and migration steps.
3. Merge the changes through a pull request. Tag the release commit on `master` with `<version>` and publish a GitHub Release for that tag.

After successful npm publication with provenance, the release workflow deploys documentation from the same commit. Maintainers can also run **Deploy documentation** manually.
