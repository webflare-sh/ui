---
name: ui-sdk-migration
description: >-
  Update a Vue or Nuxt consumer of @webflare/ui for the UI SDK migration
  targeting 0.3.0. Use for SDK peer conflicts, global CSS layer setup, async
  Button actions, and Accordion and Tab selectors and keyboard navigation.
---

# Migrate a Webflare UI app to UI SDK

These steps apply to the upcoming 0.3.0 release. The published 0.2.0 release predates the migration. Check the installed package's peer requirements before making changes.

## Required peers

Keep Vue, Panda CSS and Reka UI. Accordion, Button and Tab use UI SDK. Other controls still use Reka. Pin both SDK packages to the same tested beta.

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

## Planned changes

These areas still use Reka. Wait for the corresponding component migration before changing an app.

### Flyout triggers and Dialog slots

Review custom triggers for new binding requirements and check whether title and description slots still need their own Reka elements.

### CSS selectors and overlay placement

Inventory overrides that depend on Reka state attributes, positioning variables or portal locations. Check popup placement and form nesting after each overlay migrates.

### Keyboard behavior and form markup

Review keyboard navigation in Switch and choice controls. Test form serialization and check any selectors that query hidden native inputs.

## Verify

- Check the installed peer versions and the global CSS import order.
- Render a disabled link on the server and after hydration. It must have no `href`, with `role="link"` and `aria-disabled="true"`.
- Press an async Button twice, confirm one action runs, then retry after settlement.
- Check Accordion focus, panel animations and custom selectors in both orientations.
- Arrow through a disabled tab and confirm the selected tab stays highlighted until another enabled tab receives focus.
- Run the app's typecheck, production build and SSR tests. Exercise any CommonJS imports on the deployment Node version because UI SDK ships ES modules.
