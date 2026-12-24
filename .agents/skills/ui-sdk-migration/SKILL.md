---
name: ui-sdk-migration
description: >-
  Update a Vue or Nuxt consumer of @webflare/ui for the UI SDK migration
  targeting 0.3.0. Use for SDK peer conflicts, global CSS layer setup, async
  Button actions, Accordion and Tab navigation, Field and Switch selectors,
  Dialog slots, Flyout trigger bindings, popup placement, keyboard behavior
  and form submission.
---

# Migrate a Webflare UI app to UI SDK

These steps apply to the upcoming 0.3.0 release. The published 0.2.0 release predates the migration. Check the installed package's peer requirements before making changes.

## Required peers

Keep Vue, Panda CSS and Reka UI. Accordion, Button, Dialog, Field controls and labels, Flyout, the default FormPrompt textarea, Switch and Tab use UI SDK. Only Progress still uses Reka. Pin both SDK packages to the same tested beta.

```bash
bun add --exact @ui-sdk/vue@0.1.0-beta.26 @ui-sdk/core@0.1.0-beta.26
```

In Nuxt, keep `@webflare/ui/nuxt` as the only UI module. Keep existing component imports or the Webflare resolver in plain Vue. Remove Reka only once Webflare UI drops its peer requirement and no other app code needs it.

## Global CSS

Import the SDK foundation first in the app stylesheet. Keep the Panda configuration with `designSystem: '@webflare/ui'`.

```css
@import "@ui-sdk/core/layer.css";

@layer reset, base, tokens, recipes, utilities;
```

The Nuxt module loads the icons. In Vue, keep the separate `@webflare/ui/style.css` import for icons.

## Async Button actions

Pass the action directly with `@click="save"`. It receives a MouseEvent and SDK source details. A returned Promise blocks further presses until it settles. If repeated presses are intentional, handle errors within the app and return synchronously. A Promise returned only by a form submit handler does not put Button into its pending state.

## Accordion

Replace `[data-state="open"]` and `[data-state="closed"]` on items, headers, triggers and panels with `[data-open]` and `[data-closed]`. Panda's `_open` and `_closed` conditions already work. For orientation-specific styles, target a class on the root. The SDK omits `data-orientation` on Accordion parts.

Closed panels unmount after the exit animation. In custom animations, replace `--reka-accordion-content-height` and `--reka-accordion-content-width` with `--accordion-panel-height` and `--accordion-panel-width`. Generated IDs have changed. The trigger receives `aria-controls` while its panel is registered in the browser. Use the ARIA relationship instead of constructing IDs.

Arrow keys still wrap in the direction set by `orientation`. Home and End focus the first and last triggers. Set `dir="rtl"` on the accordion or an ancestor for right-to-left navigation. In single mode the open trigger reports `aria-disabled="true"` and stays open until another item opens.

## Tab

Replace `[data-state="active"]` with `[data-selected]`. In Panda overrides for the selected tab, change `_active` to `_selected`. Use `[aria-selected="false"]` for inactive tabs. Use `[aria-disabled="true"]` or `[data-disabled]` for disabled tabs. Arrow keys can focus them, but pressing them leaves the selection unchanged.

Keep the existing `v-model`, `default-value` and `change` bindings. Omitting both initial values still starts with no selection.

## Field and Switch

Keep the existing Field components, models and feedback. Webflare still supplies the Field context and validation. Give Select and RadioGroup a visible `label` so their accessible names are present during SSR. Native attributes such as `maxlength` reach the input or textarea.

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

Checked checkboxes and switches submit `on`. Unchecked ones submit nothing. Select submits the selected string or an empty string for the placeholder. Disabled fields are omitted, including the hidden full value of FieldUrl, which previously submitted even when disabled. To reset controlled choices, set their models explicitly. FormPrompt keeps its native form and its uncontrolled textarea named `message`. Enter inserts a newline.

## Dialog

Keep `v-model:open` and the external button that sets it. Opening moves focus into the modal, traps Tab and locks page scrolling. The close button, Escape and a backdrop press return focus to the previously focused element when it is still available.

Remove Reka's `DialogTitle` and `DialogDescription` from `#title` and `#description`. Webflare now renders the title and description elements around the slot content. The props still render escaped text.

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

Mouse hover opens immediately without moving focus. Leaving the trigger and panel starts a 150 ms close delay. Press the trigger during a preview to pin it. Touch and pen require a press. Clicking or using the keyboard to open a closed panel moves focus inside. Escape returns focus to the trigger. Keep `useFlyout` for standalone custom markup.

Flyout prefers the bottom edge with `left` mapped to start and `right` to end. It now flips or shifts near viewport edges. Read `data-side` and `data-align` on the panel for actual placement. Replace `--reka-popover-trigger-width` with `--anchor-width` and `--reka-popover-content-available-height` with `--available-height`.

## Overlay styles and DOM placement

On Dialog content and backdrop and on Flyout trigger and content, replace `[data-state="open"]` and `[data-state="closed"]` with `[data-open]` and `[data-closed]`. Use `'&[data-open]'` and `'&[data-ending-style]'` in Flyout content overrides to match the recipe. Put exit animations on `[data-ending-style]` so they finish before unmount.

Dialog and Flyout normally render in place in the browser's top layer, with a body portal fallback. Remove assumptions about body children and Reka popper wrappers. Check inherited styles, ancestor selectors and bubbling click handlers. If a layout rule such as `& > *` overrides panel sizing, scope it to `& > :not([popover])`. Keep dialogs and popup forms outside surrounding forms. Top-layer order takes precedence over ordinary page z-index.

## Verify

- Check the installed peer versions and the global CSS import order.
- Render a disabled link on the server and after hydration. It must have no `href`, with `role="link"` and `aria-disabled="true"`.
- Press an async Button twice, confirm one action runs, then retry after settlement.
- Check Accordion focus, panel animations and custom selectors in both orientations.
- Arrow through a disabled tab and confirm the selected tab stays highlighted until another enabled tab receives focus.
- Check the switch thumb in both color modes, Select positioning and keyboard focus, and the submitted values of named, unnamed and disabled fields.
- Open a Dialog from an external button. Check Tab, Shift+Tab, Escape, backdrop dismissal and focus return. Escape in a nested Select or Flyout should close just that popup.
- Check custom Flyout triggers with a mouse, keyboard and touch. Verify pinning, focus return and placement near viewport edges.
- Run the app's typecheck, production build and SSR tests. Exercise any CommonJS imports on the deployment Node version because UI SDK ships ES modules.
