---
name: ui-sdk-migration
description: >-
  Migrate Vue and Nuxt apps from @webflare/ui 0.2.x to 1.0.0. Use for
  removing reka-ui, installing UI SDK peers and CSS, async Button actions,
  Accordion and Tab navigation, Field and Switch selectors, form submission,
  Dialog slots, Flyout trigger bindings, popup placement, Progress styling
  and ARIA, Carousel paging, controls and the new useCarousel API.
---

# Upgrade Webflare UI from 0.2.x to 1.0.0

Start here for Vue and Nuxt. Update dependencies and global CSS, then review the components your app uses. The [1.0 public API reference](../webflare-ui-1.0-migration/SKILL.md) provides before-and-after examples for each rename, slot and event.

## ESM-only package imports

Use ES module imports for all Webflare UI entry points. Convert CommonJS configuration files that load the resolver or preset to `.mjs` or use `"type": "module"`. For example, use `import WebflareResolver from '@webflare/ui/resolver'` and `export default` in the Vite config. Replace synchronous component loading with named imports such as `import { Button } from '@webflare/ui'`.

Replace `@webflare/ui/components` with `@webflare/ui` and `@webflare/ui/preset` with `@webflare/ui/design-preset` for token-only apps. See [imports and composables](../webflare-ui-1.0-migration/SKILL.md#esm-imports-and-composables) for examples.

- Replace `createInjectionKey` with a Vue `InjectionKey<T>` and a local symbol.
- Replace `useFlyout`, its leaf entry and Nuxt auto-import with `FlyoutRoot` and the [trigger slot](#flyout). Remove `FlyoutOptions` and `FlyoutOpenReason`.
- Rename `useFormData(form).getJson()` to `getValues()` and `FormJson` to `FormValues`. This keeps the last string or File for each name. Use `getFormData()` for repeated values.

## Required peers

Use Vue `^3.5.44` and update `@pandacss/dev` to `^2.8.0`. TypeScript is optional (`^5.9.3 || ^6.0.0`). Install both required UI SDK peers at the exact versions below. Webflare UI no longer depends on Reka UI.

```bash
bun add @webflare/ui@1.0.0 @pandacss/dev@^2.8.0
bun add --exact @ui-sdk/vue@0.1.0-beta.26 @ui-sdk/core@0.1.0-beta.26
```

In Nuxt, keep `@webflare/ui/nuxt` as the only UI module. Keep existing component imports or the Webflare resolver in plain Vue. When no code needs Reka UI, run `bun remove reka-ui`. Remove any `reka-ui` entries from transpile and dependency optimization settings when uninstalling it.

## Global CSS

Import the SDK foundation first in the app stylesheet. Keep the Panda configuration with `designSystem: '@webflare/ui'`.

```css
@import "@ui-sdk/core/layer.css";

@layer reset, base, tokens, recipes, utilities;
```

The Nuxt module loads the icons. In Vue, keep the separate `@webflare/ui/style.css` import for icons.

## Content, slots and defaults

Visible content props now render **trusted HTML**, including labels, option text and validation errors. Sanitize untrusted input before binding it or use Vue interpolation in the [matching slots](../webflare-ui-1.0-migration/SKILL.md#trusted-html-and-slots), for example `<WfButton>{{ userText }}</WfButton>`. Keep accessible names, attributes, placeholders and form values plain.

Apply the [prop changes](../webflare-ui-1.0-migration/SKILL.md#component-props-and-behavior) and [slot and CSS changes](../webflare-ui-1.0-migration/SKILL.md#slot-names-style-targets-and-event-types) before checking SDK behavior.

- Alert uses `borderRadius` in place of `borderSize`. The parent hides it on `dismiss`. The default `dismissLabel` is “Dismiss alert”.
- ListItem shows a state icon by default. Pass `:icon="false"` to hide it.
- Rename HeroLead and PricingCardHeader `#prepend` and `#append`, and CarouselRoot `#carousel-before` and `#carousel-after`, to `#before` and `#after`.

## Async Button actions

Rename Button `to` to `href` for a native anchor. The default slot replaces the label and preserves the icon. Pass the action directly with `@click="save"`. It receives a MouseEvent and SDK source details. A returned Promise blocks further presses until it settles. If repeated presses are intentional, handle errors within the app and return synchronously. A Promise returned only by a form submit handler does not put Button into its pending state.

## Accordion

Replace `[data-state="open"]` and `[data-state="closed"]` on items, headers, triggers and panels with `[data-open]` and `[data-closed]`. Panda's `_open` and `_closed` conditions already work. For orientation-specific styles, target a class on the root. The SDK omits `data-orientation` on Accordion parts.

Closed panels unmount after the exit animation. In custom animations, replace `--reka-accordion-content-height` and `--reka-accordion-content-width` with `--accordion-panel-height` and `--accordion-panel-width`. Generated IDs have changed. The trigger receives `aria-controls` while its panel is registered in the browser. Use the ARIA relationship instead of constructing IDs.

Arrow keys still wrap in the direction set by `orientation`. Home and End focus the first and last triggers. Set `dir="rtl"` on the accordion or an ancestor for right-to-left navigation. In single mode the open trigger reports `aria-disabled="true"` and stays open until another item opens.

## Tab

Replace `[data-state="active"]` with `[data-selected]`. In Panda overrides for the selected tab, change `_active` to `_selected`. Use `[aria-selected="false"]` for inactive tabs. Use `[aria-disabled="true"]` or `[data-disabled]` for disabled tabs. Arrow keys can focus them, but pressing them leaves the selection unchanged.

Use `defaultValue` for local selection or `v-model` for two-way binding. With neither, selection starts empty. A bound `modelValue` stays selected until the parent accepts a request. Both `update:modelValue` and `change` report the request. The latter emits `{ value, direction? }` with direction based on DOM order. Use `css.list` and pass `aria-label` or `aria-labelledby` to name the tablist.

## Field and Switch

Use `Field.*` or `WfField*`. Native attributes, classes, listeners and ARIA attributes reach the control. Check selectors that expected them on a wrapper. Give Select and RadioGroup a visible label. Field links labels, messages and errors before hydration and merges external ARIA references without duplicates. A present `#error` slot marks the field invalid, so put `v-if` on the slot itself.

For a custom control inside `Field.Base`, disable attribute inheritance, call `const { controlAttrs } = useField()` in setup and apply `v-bind="controlAttrs($attrs)"` to the input. Wrap CSS overrides in `css.raw()`. Use `css.root` for the outer field, `css.control` for the control and `css.group` for the inner FieldSwitch or FieldUrl wrapper. Check background and spacing overrides in both modes because equivalent properties now replace recipe defaults.

For checkbox, radio and switch styles, replace `[data-state="checked"]` and `[data-state="unchecked"]` with `[data-checked]` and `[data-unchecked]`. Use `'&[data-checked]'` in Panda overrides for both the switch track and the thumb. Replace the old thumb selector `'[data-state="checked"] &'` because the thumb now carries its own state.

Space toggles a switch. Enter used to toggle it in Reka UI. Enter now requests form submission without changing the switch. Checkbox and radio controls also support Enter to submit. Check submit handlers and native validation before deploying.

## Select

Use a nonempty string for each option value. Both `null` and `''` show the placeholder. The selected label renders before the menu opens, including during SSR.

Target `[data-open]` or `[data-closed]` on the trigger and content, `[data-selected]` on chosen options and `[data-highlighted]` on the active option. The listbox scrolls on the content itself. Remove selectors that assume a Reka portal, popper wrapper or viewport. The SDK uses the browser top layer in place, with a body portal fallback where the top layer is unavailable. The modal popup locks scrolling and makes the rest of the page inert. It opens at bottom/start with a 4px offset when space permits. Arrow keys stop at the ends.

Replace Reka variables on the positioned content. Read `--available-height` there because it may not inherit.

| Old variable | New variable |
| --- | --- |
| `--reka-select-trigger-width` | `--anchor-width` |
| `--reka-select-trigger-height` | `--anchor-height` |
| `--reka-select-content-available-height` | `--available-height` |
| `--reka-select-content-available-width` | `--available-width` |
| `--reka-select-content-transform-origin` | `--transform-origin` |

## Form submission

Use `FormData` or `useFormData()` and read by name. Checkbox and Switch render a button and a visually hidden native checkbox. Each radio has a hidden native radio. Select replaces the hidden native select with a visually hidden textarea. These SDK elements have inline hiding styles and may exist even without a name. Target the visible controls by role and label in tests.

Checked checkboxes and switches submit `on`. Unchecked ones submit nothing. Select submits the selected string or an empty string for the placeholder. Disabled fields are omitted, including the hidden full value of FieldUrl, which previously submitted even when disabled. To reset controlled choices, set their models explicitly. FormPrompt now submits by default and emits a native `SubmitEvent` in place of the form element. Read `event.currentTarget` during the handler. Use `@submit.prevent` for local handling. It keeps its native form and its uncontrolled textarea named `message`. Enter inserts a newline.

## Dialog

Keep `v-model:open` and the external button that sets it. Opening moves focus into the modal, traps Tab and locks page scrolling. The close button, Escape and a backdrop press return focus to the previously focused element when it is still available.

Remove Reka's `DialogTitle` and `DialogDescription` from `#title` and `#description`. Webflare now renders the title and description elements around the slot content. The props render trusted HTML. Sanitize external strings or interpolate text in the slots.

```vue
<WfDialogRoot v-model:open="open">
  <template #title>Archive draft?</template>
  <template #description>You can <strong>restore</strong> it later.</template>
</WfDialogRoot>
```

`#header` still replaces the entire header. If you use it, include `DialogTitle`, an optional `DialogDescription` and a visible `DialogClose` from `@ui-sdk/vue/dialog` yourself.

## Flyout

The `#trigger` slot now exposes `{ open, toggle, triggerProps }`. Bind `triggerProps` to a single native button or WfButton. It supplies click, keyboard and hover handling, `aria-haspopup`, `aria-expanded`, `aria-controls` while the panel is mounted, and the element reference for positioning and focus return. Do not also attach `@click="toggle"`. A WfButton keeps `data-slot="button"`, so target your own class for custom trigger styles.

```vue
<WfFlyoutRoot>
  <template #trigger="{ open, triggerProps }">
    <WfButton v-bind="triggerProps" :label="open ? 'Close details' : 'View details'" />
  </template>
  <p>Project details</p>
</WfFlyoutRoot>
```

Mouse hover opens immediately without moving focus. Leaving the trigger and panel starts a 150 ms close delay. Press the trigger during a preview to pin it. Touch and pen require a press. Clicking or using the keyboard to open a closed panel moves focus inside. Escape returns focus to the trigger.

Replace `direction="left"` and `direction="right"` with logical `align="start"` (default) and `align="end"` on FlyoutRoot and FlyoutDropdown. Use bare icon names. The visible trigger supplies the accessible name unless you pass `ariaLabel`. Flyout prefers the bottom edge and flips or shifts near viewport edges. Read `data-side` and `data-align` on the panel for actual placement. Replace `--reka-popover-trigger-width` with `--anchor-width` and `--reka-popover-content-available-height` with `--available-height`.

## Overlay styles and DOM placement

On Dialog content and backdrop and on Flyout trigger and content, replace `[data-state="open"]` and `[data-state="closed"]` with `[data-open]` and `[data-closed]`. Use `'&[data-open]'` and `'&[data-ending-style]'` in Flyout content overrides to match the recipe. Put exit animations on `[data-ending-style]` so they finish before unmount.

Dialog and Flyout normally render in place in the browser's top layer, with a body portal fallback. Remove assumptions about body children and Reka popper wrappers. Check inherited styles, ancestor selectors and bubbling click handlers. If a layout rule such as `& > *` overrides panel sizing, scope it to `& > :not([popover])`. Keep dialogs and popup forms outside surrounding forms. Top-layer order takes precedence over ordinary page z-index.

## Progress

Rename the read-only `modelValue` prop and slot field to `value`. Invalid maxima become 100. The outer `root` is now the SDK `role="progressbar"` element. It contains the optional `value` span followed by `track`, with `indicator` and the default slot inside the track. Move role and range selectors from the track to the root. Keep interactive elements outside the progressbar.

- `null` or an omitted value means indeterminate. There is no `aria-valuenow` in this state. Numeric readings clamp to the range from zero to max.
- `getValueLabel(value, max)` still sets the accessible name via `aria-label`. It defaults to a whole percentage or “Progress” when indeterminate. Prefer a task name such as “Copying files”.
- `getValueText(value, max)` sets `aria-valuetext`. The SDK supplies a formatted percentage by default for numeric readings. The visible value is hidden from screen readers. Both slots receive normalized `{ value, max, percentage }` with an integer percentage.
- Replace `[data-state="indeterminate"]`, `[data-state="loading"]` and `[data-state="complete"]` with `[data-indeterminate]`, `[data-progressing]` and `[data-complete]`. Remove selectors on `data-value` and `data-max`. Read `aria-valuenow` and `aria-valuemax` on the root.
- Remove any reliance on the 0–100 width classes. UI SDK writes `--progress-value` on the root and `width` and `inset-inline-start` on the indicator for numeric readings. The fill can be fractional. Keep the indicator absolutely positioned in the relative track. The indeterminate width and animation still come from Panda.

## Carousel

Keep `CarouselRoot`, `CarouselItem` and `CarouselNavigation` and remove assumptions about list markup. Use the `before` and `after` slots for headings and controls. The root is a named region containing a viewport div, a content div and slide divs with group semantics. Give the region an `aria-label`. Slides outside the view become inert once focus leaves them.

| In 0.2.x | In 1.0.0 |
| --- | --- |
| `scrollMode="item"` | Omit the prop or set `:slides-per-page="1"` |
| `scrollMode="viewport"` | Use `slides-per-page="auto"` to group slides by measured width |
| `wheelNavigation` | Remove it. Native wheel, trackpad and touch scrolling follow the carousel axis. A horizontal carousel leaves vertical wheel input to the page. |
| `ul > li`, viewport gap | Target `css.content` for the flex gap and each item’s `css.root` for sizing |
| `.active`, `.visible`, `data-carousel-visibility` | Use `[data-active]` for slides on the current page and `[data-in-view]` for slides at least half visible |
| Native disabled navigation buttons | Target `[data-disabled]` or `[aria-disabled="true"]`. The SDK keeps the end buttons focusable. |
| `#action-prev` and `#action-next` replace buttons using `handlePrev` and `handleNext` | Supply button content only. Both slots receive `{ disabled }`. Keep `prevLabel` and `nextLabel` for accessible names and remove click handlers and nested buttons. |

Pages start at 1. Bind `v-model:page` or set `defaultPage`. A number for `slidesPerPage` sets the group size. The default item fills the viewport. Existing `flex: '0 0 …'` overrides still work. For two equal slides with the default 16px gap, set each item’s `css.root` to `css.raw({ flex: '0 0 calc(50% - 8px)' })` and use `:slides-per-page="2"`. Pages with identical snap positions merge. Let UI SDK manage overflow, snap points and CSS order in loops.

Configure `loop`, `align`, `orientation`, `drag`, `dragFree`, `skipSnaps` and `disabled` on the root. Set a viewport height for vertical scrolling. Set `defaultPlaying` and `interval` in milliseconds for autoplay or use `v-model:playing` to control it. The uncontrolled default respects reduced motion. Listen for `page-change` and `playing-change` with the proposed value and a second argument typed as `CarouselPageChangeDetails` or `CarouselPlayingChangeDetails` from `@webflare/ui`. Call `details.cancel()` to prevent the change. Use `page-change-complete` for the settled page.

Add `CarouselIndicators` for automatic dots after measurement or supply `CarouselIndicator` children with one-based `page` and descriptive labels. Style the selected tab with `[data-selected]`. Put `CarouselPlayToggle` before rotating slides. Its default slot receives `{ playing, paused }`.

### External controls and useCarousel

Remove `CarouselContextKey`, `CarouselContext`, `CarouselOptions` and `CarouselScrollMode` imports. SDK controls inside the root connect automatically. Replace `useCarousel(options, carousel)` and the DOM ref with one `useCarousel()` call in setup. Bind the returned `controller` to the root and any external Navigation, Indicators or PlayToggle.

```vue
<script setup lang="ts">
import { useCarousel } from '@webflare/ui'

const { controller, page, pageCount } = useCarousel()
</script>

<template>
  <WfCarouselRoot :controller="controller" aria-label="Gallery">
    <WfCarouselItem v-for="name in ['Lake', 'Forest', 'Coast']" :key="name">
      {{ name }}
    </WfCarouselItem>
  </WfCarouselRoot>
  <WfCarouselNavigation :controller="controller" />
  <span v-if="pageCount">{{ page }} of {{ pageCount }}</span>
</template>
```

- Replace `currentCarouselItemIndex` and `pages` with the read-only refs `page` and `pageCount`. The count is null before measurement. A page may contain several items.
- Use `canPrevious` and `canNext` for button availability. `playing` and `progress` expose rotation and scroll progress (0 to 1). The subscription ends with the Vue scope.
- Replace `handlePrev` and `handleNext` with `previous()` and `next()`. Use `setPage(n)`, `play()` and `pause()` for direct control.
- Remove `handleWheel`, `carouselItems`, `carouselItem`, `visibleCarouselItems`, `scrollDirection` and `allItemsVisible`. Use the page events and slide attributes above. The composable no longer manages arbitrary scroll containers.

Check CSP and SSR snapshots for both components. The SDK writes calculated style attributes on Progress and on the Carousel viewport, content and slides before hydration. It also writes layout variables and loop order after measurement. Keep the app’s SDK layer import and allow for these specific styles in tests.

## Verify

- Check the installed peer versions and the global CSS import order.
- Render a disabled link on the server and after hydration. It must have no `href`, with `role="link"` and `aria-disabled="true"`.
- Press an async Button twice, confirm one action runs, then retry after settlement.
- Check Accordion focus, panel animations and custom selectors in both orientations.
- Arrow through a disabled tab and confirm the selected tab stays highlighted until another enabled tab receives focus.
- Check the switch thumb in both color modes, Select positioning and keyboard focus, and the submitted values of named, unnamed and disabled fields.
- Open a Dialog from an external button. Check Tab, Shift+Tab, Escape, backdrop dismissal and focus return. Escape in a nested Select or Flyout should close just that popup.
- Check custom Flyout triggers with a mouse, keyboard and touch. Verify pinning, focus return and placement near viewport edges.
- Check the progressbar name, value text, fractional fill, complete and indeterminate states.
- Try carousel navigation, arrows, touch, variable widths and external controls in a browser. Check autoplay with reduced motion, narrow layouts and hydration.
- Run the app's typecheck, production build and SSR tests. Verify that the deployment runtime loads the ESM entry points.
