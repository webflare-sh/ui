---
name: ui-sdk-migration
description: >-
  Update a Vue or Nuxt consumer of @webflare/ui for the UI SDK migration
  targeting 0.3.0. Use for SDK peer conflicts, global CSS layer setup, async
  Button actions, Accordion and Tab navigation, Field and Switch selectors,
  Select placement, keyboard behavior and form submission.
---

# Migrate a Webflare UI app to UI SDK

These steps apply to the upcoming 0.3.0 release. The published 0.2.0 release predates the migration. Check the installed package's peer requirements before making changes.

## Required peers

Keep Vue, Panda CSS and Reka UI. Accordion, Button, Field controls and labels, the default FormPrompt textarea, Switch and Tab use UI SDK. Dialog, Flyout and Progress still use Reka. Pin both SDK packages to the same tested beta.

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

## Planned changes

These areas still use Reka. Wait for the corresponding component migration before changing an app.

### Flyout triggers and Dialog slots

Review custom triggers for new binding requirements and check whether title and description slots still need their own Reka elements.

### CSS selectors and overlay placement

Inventory overrides that depend on Reka state attributes, positioning variables or portal locations. Check popup placement and form nesting after each overlay migrates.

## Verify

- Check the installed peer versions and the global CSS import order.
- Render a disabled link on the server and after hydration. It must have no `href`, with `role="link"` and `aria-disabled="true"`.
- Press an async Button twice, confirm one action runs, then retry after settlement.
- Check Accordion focus, panel animations and custom selectors in both orientations.
- Arrow through a disabled tab and confirm the selected tab stays highlighted until another enabled tab receives focus.
- Check the switch thumb in both color modes, Select positioning and keyboard focus, and the submitted values of named, unnamed and disabled fields.
- Run the app's typecheck, production build and SSR tests. Exercise any CommonJS imports on the deployment Node version because UI SDK ships ES modules.
