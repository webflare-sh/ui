# Changelog

## 1.0.2

[compare changes](https://github.com/webflare-sh/ui/compare/1.0.1...1.0.2)

### Fixes

- List markers have stronger contrast in light and dark modes and stay centered on the first line when text wraps. Large markers now use a 24px circle with a 16px icon ([#56](https://github.com/webflare-sh/ui/pull/56)).
- PricingCard now uses the `xl` corner radius (16px) by default, up from `md` (6px) ([#58](https://github.com/webflare-sh/ui/pull/58)).

### Improvements

- Added `sizes.icon` tokens from `xs` through `xl` (12px, 16px, 20px, 24px and 32px) and the `fontSizes.2xs` token (10px) ([#56](https://github.com/webflare-sh/ui/pull/56)).
- Contributors can run `bun run dev:docs` after installation. The docs now hot reload Vue components, Panda styles and token values directly from workspace sources ([#56](https://github.com/webflare-sh/ui/pull/56)).

## 1.0.1

[compare changes](https://github.com/webflare-sh/ui/compare/1.0.0...1.0.1)

### Improvements

- Simplified build orchestration: the root `dist/` is assembled once per build, development commands work on a fresh checkout, and CI typechecks the root scripts and the Nuxt module ([#49](https://github.com/webflare-sh/ui/pull/49)).
- Retired the duplicate Nuxt playground and its second `bun.lock`. Preset, repository and Nuxt test suites are reorganized with full coverage preserved ([#50](https://github.com/webflare-sh/ui/pull/50)).
- Replaced `@iconify/json` with `@iconify-json/ph` and made icon generation explicit with `bun run build:icons`. Static recipe results are shared, injection fallbacks are created lazily, and List, PricingCard, Carousel and Accordion allocate fewer objects. Consumer bundle and CSS size checks run in CI ([#51](https://github.com/webflare-sh/ui/pull/51)).
- Simplified documentation maintenance: `verify:docs` prepares the docs once in CI and deployment, API validation now checks default values and required props, the metadata transpilation workaround is removed, and the token gallery is grouped ahead of time ([#53](https://github.com/webflare-sh/ui/pull/53)).

## 1.0.0

[compare changes](https://github.com/webflare-sh/ui/compare/0.2.0...1.0.0)

Start with the [0.2.x to 1.0.0 upgrade guide](.agents/skills/ui-sdk-migration/SKILL.md) and use the [public API migration examples](.agents/skills/webflare-ui-1.0-migration/SKILL.md) to update templates and handlers.

### Breaking changes

- **Installation.** UI SDK replaces Reka UI. Install both required external peers, `@ui-sdk/vue` and `@ui-sdk/core`, at exactly `0.1.0-beta.26`. Import `@ui-sdk/core/layer.css` before the Panda layer order. Update `@pandacss/dev` to `^2.8.0`.
- **ES modules only.** CommonJS builds, declarations and `require` entries are gone. Replace `@webflare/ui/components` with `@webflare/ui` and `@webflare/ui/preset` with `@webflare/ui/design-preset` for token-only apps.
- **Visible content now renders trusted HTML.** Sanitize external strings, including validation errors, or interpolate them in the matching slots for escaped text. Accessible names, attributes, placeholders and form values remain plain text.
- **Composables.** Replace `createInjectionKey` with a typed Vue injection key. Replace `useFlyout`, its leaf entry and Nuxt auto-import with `FlyoutRoot`. Remove `FlyoutOptions` and `FlyoutOpenReason`. Rename `useFormData().getJson()` to `getValues()` and `FormJson` to `FormValues`. Use `getFormData()` for repeated values.
- **Button, Alert and List.** Rename Button `to` to `href` for native links. Its default slot replaces the label. Click handlers receive a MouseEvent and SDK details, and returning a promise blocks repeat presses. Rename Alert `borderSize` to `borderRadius`. The parent must hide the alert on `dismiss`. The new `dismissLabel` defaults to “Dismiss alert”. ListItem shows a state icon unless `icon` is false.
- **Field and Switch.** Composed fields forward native attributes, classes and listeners to the control. Labels, descriptions and errors are linked during SSR and hydration. A present error slot marks the field invalid. SDK controls use hidden native form elements. Unnamed groups and disabled fields, including FieldUrl, no longer contribute values. Space toggles a switch and Enter requests submission.
- **FormPrompt.** The browser submits by default. Handlers receive a native `SubmitEvent` in place of the form. Use `@submit.prevent` for local handling. The uncontrolled textarea is named `message`. The `action`, `id` and `name` props are optional.
- **Accordion and Tab.** Update state selectors and panel animation variables for SDK markup. Closed Accordion panels unmount after animation. Disabled tabs can receive focus. A bound Tab `modelValue` stays under parent control. Use `defaultValue` for local state. The `change` payload reports the requested value and an optional direction based on DOM order.
- **Dialog, Flyout and Select.** Update portal assumptions, state selectors and positioning variables for SDK popups. Dialog wraps title and description slots. Bind Flyout `triggerProps` once to a custom trigger. Replace `direction` with logical `align` (default `start`) and pass bare icon names. Check focus return, keyboard navigation and placement near viewport edges.
- **Progress.** Rename `modelValue` to `value`. Both slots receive normalized `{ value, max, percentage }`. The progressbar role moves to the root. Progress and Carousel now use SDK-calculated inline styles during SSR.
- **Carousel.** Replace `scrollMode` with `slidesPerPage` and remove `wheelNavigation`. Replace the old `useCarousel(options, ref)` API with `useCarousel()`, its SDK controller and one-based pages. Remove `CarouselContextKey`, `CarouselContext`, `CarouselOptions` and `CarouselScrollMode`. Navigation slots provide button content and receive `{ disabled }`. Page and playback events carry a proposed value and cancelable change details.
- **Slots and CSS.** Rename HeroLead and PricingCardHeader `prepend`/`append` and CarouselRoot `carousel-before`/`carousel-after` to `before`/`after`. Use `css.root` for outer elements, `css.list` for the tablist, `css.group` for inner FieldSwitch and FieldUrl groups and `css.content` for Carousel gaps. Equivalent background and spacing overrides now replace recipe defaults.

### Improvements and fixes

- Added `useField()` for custom controls, typed Field style maps, Carousel indicators and playback controls, and the `CarouselPageChangeDetails` and `CarouselPlayingChangeDetails` event types.
- Fixed generated radio radii, Select shadows, Alert close button sizing, Loader animation and nested Card defaults. Improved contrast for Field errors, selected tabs, PricingCard badges and Alerts.
- Made component namespaces and Panda declarations portable under strict TypeScript settings. Packed consumers verify Vue component identity, SSR, Panda CSS generation and Nuxt module installation. TypeScript remains optional (`^5.9.3 || ^6.0.0`).
- Added standalone documentation with live examples, API references, a token gallery and a theme switch. Release docs deploy after npm publication succeeds.
- Standardized repository development on Bun >= 1.4.0 with `bun@1.4.4` and one lockfile. Consumers can use other ESM runtimes.

## 0.2.0

[compare changes](https://github.com/webflare-sh/ui/compare/0.1.1...0.2.0)

### 🚀 Enhancements

- ⚠️  Replace the WfUI plugin with an auto-import resolver ([#25](https://github.com/webflare-sh/ui/pull/25), fixes [#24](https://github.com/webflare-sh/ui/issues/24))

#### ⚠️ Breaking Changes

- ⚠️  Replace the WfUI plugin with an auto-import resolver ([#25](https://github.com/webflare-sh/ui/pull/25))

  `WfUI` (`app.use(WfUI)`) and the default export of `@webflare/ui` are removed; the package registers nothing globally. Vue apps add `Components({ resolvers: [WebflareResolver()] })` from `unplugin-vue-components` with `@webflare/ui/resolver` to keep `Wf*` tags, or import the components they use. Nuxt apps are not affected. See the README's Vue section and the [migration guide](https://github.com/webflare-sh/ui/blob/master/.agents/skills/wfui-plugin-removal/SKILL.md).

### ❤️ Contributors

- Claude <noreply@anthropic.com>

## 0.1.1

[compare changes](https://github.com/webflare-sh/ui/compare/0.1.0...0.1.1)

### 🩹 Fixes

- Use release tags without a v prefix ([7e05eb7](https://github.com/webflare-sh/ui/commit/7e05eb7))
- Accept TypeScript 6 as the optional typescript peer ([#22](https://github.com/webflare-sh/ui/pull/22))

### ❤️ Contributors

- Claude <noreply@anthropic.com>
- ROBJkE <robert@fyrst.digital>

## 0.1.0

First release of `@webflare/ui`, the Webflare design system.

- Vue 3 components built on Reka UI: Accordion, Alert, Badge, Button, Card, Carousel, Dialog, Field, Flyout, Form, Hero, List, Loader, PricingCard, Progress, Switch, and Tab. Every component takes a `css` prop for per-slot style overrides.
- Webflare colors: a coral `brand` ramp (50–900), `primary` in the brand color, and the roles `primary-pale`, `neutral`, `surface`, `surface-muted`, `border`, `muted`, `text.muted`, `text.placeholder`, `loader.track`, `input-*`, and `accent-*`, plus the `danger` / `success` / `warning` / `info` status colors.
- Light is the default color mode. Dark applies on and inside an element with the `.dark` class, and when the OS prefers dark.
- Design tokens for spacing, radii, font sizes, font weights, line heights, letter spacings, sizes, durations, easings, and shadows (focus rings, `card`, `float`).
- Panda CSS design system. Apps set `designSystem: '@webflare/ui'` and get the theme and every component style. Token-only apps can use `@webflare/ui/design-preset`.
- Nuxt module at `@webflare/ui/nuxt` (config key `wfUi`). It auto-imports the components with the `Wf` prefix (`WfButton`, `WfCardRoot`, …). Vue apps use the `WfUI` plugin.
- Phosphor icons as single-color CSS masks in `@webflare/ui/style.css`, with 35 `.icon-*` classes.
- Figtree font stack. The package ships no font files.
