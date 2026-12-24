---
name: webflare-ui-1.0-migration
description: Migrate a Vue or Nuxt consumer of @webflare/ui to the public 1.0 API. Covers package imports, trusted content, slots, CSS targets, state and events.
---

# Migrate to the public 1.0 API

For upgrades from 0.2.x, start with the [1.0.0 upgrade guide](../ui-sdk-migration/SKILL.md) for installation, CSS and SDK behavior. Review content sources before deploying. In the tables below, the left column shows the previous code and the right column shows the replacement. Nuxt uses the same component names with a Wf prefix.

## ESM imports and composables

| Before | After |
| --- | --- |
| `import { Button } from '@webflare/ui/components'` | `import { Button } from '@webflare/ui'` |
| `import { preset } from '@webflare/ui/preset'` | `import { preset } from '@webflare/ui/design-preset'` for token-only apps |
| `import { createInjectionKey } from '@webflare/ui'` and `createInjectionKey<State>('state')` | `import type { InjectionKey } from 'vue'` and `const key: InjectionKey<State> = Symbol('state')` |
| `const data: FormJson \| null = useFormData(form).getJson()` | `const data: FormValues \| null = useFormData(form).getValues()` |

Keep `designSystem: '@webflare/ui'` for apps using the components. Named parts, namespaces, Vue leaf imports and the Nuxt module remain available. The values record keeps the last string or File for each name. Use `getFormData()?.getAll('tag')` to preserve repeated entries.

The standalone `useFlyout`, its Vue entry, Nuxt auto-import, `FlyoutOptions` and `FlyoutOpenReason` are removed. Replace `const { open, toggle } = useFlyout(options)` and the manually toggled panel with the following composition. Apps that need independent disclosure state should own it locally.

```vue
<FlyoutRoot>
  <template #trigger="{ open, triggerProps }">
    <button v-bind="triggerProps">{{ open ? 'Close' : 'Browse' }}</button>
  </template>
  <nav>…</nav>
</FlyoutRoot>
```

Bind the trigger props once. They already handle activation. The remaining auto-imports are `useCarousel`, `useField` and `useFormData`.

## Trusted HTML and slots

Visible content props render trusted HTML. **Sanitize untrusted strings in your app** before passing them to props, including validation responses. Use the slots below with Vue interpolation for escaped text or Vue nodes for reactive markup. Attribute values, placeholders, FormPrompt inputs, Loader status, Progress accessibility callbacks and close or dismiss labels take plain text.

These previously escaped content props now interpret HTML. The replacements keep dynamic text escaped.

| Before | After |
| --- | --- |
| `<AlertRoot :messages="rows" />` | `<AlertRoot :messages="rows"><template #title="{ message }">{{ message.title }}</template><template #description="{ message }">{{ message.description }}</template></AlertRoot>` |
| `<BadgeRoot :label="text" />` | `<BadgeRoot><template #label>{{ text }}</template></BadgeRoot>` |
| `<DialogRoot :title="name" :description="info" />` | `<DialogRoot><template #title>{{ name }}</template><template #description>{{ info }}</template></DialogRoot>` |
| `<PricingCardHeader :title="name" :subtitle="info" />` | `<PricingCardHeader><template #title>{{ name }}</template><template #subtitle>{{ info }}</template></PricingCardHeader>` |
| `<PricingCardBadge :label="text" />` | `<PricingCardBadge>{{ text }}</PricingCardBadge>` |
| `<PricingCardPricing :price="price" />` | `<PricingCardPricing><template #price>{{ price }}</template></PricingCardPricing>` |
| `<FieldLabel :label="text" />` | `<FieldLabel>{{ text }}</FieldLabel>` |
| `<FieldInput :label="text" />` | `<FieldInput><template #label>{{ text }}</template></FieldInput>` |
| `<FieldSelect :options="options" />` | `<FieldSelect :options="options"><template #option="{ option }">{{ option.label }}</template></FieldSelect>` |
| `<SwitchRoot :label="text" />` | `<SwitchRoot><template #label>{{ text }}</template></SwitchRoot>` |
| `<CarouselNavigation :prev-label="text" />` | `<CarouselNavigation prev-label="Previous"><template #action-prev>{{ text }}</template></CarouselNavigation>` |

Alert slots also receive the row index. Badge and FieldLabel allow slot-only labels. PricingCard data inherited from the root follows the same rules. Replace the feature list with the Body default slot when interpolating features. Use `#option` for RadioGroup too, and `#action-next` for nextLabel. Carousel derives plain accessible names from the labels.

FieldBase and all composed fields support `#label`, `#message` and `#error`. The error slot sets invalid state, so put the condition on the slot, e.g. `<template v-if="error" #error>{{ error }}</template>`. Standalone FieldMessage and FieldError accept default slots. Accordion gains `<template #title="{ item }">{{ item.title }}</template>` alongside icon and content. Card, Hero, List, Tab and Flyout retain their existing content slots.

## Component props and behavior

| Before | After |
| --- | --- |
| `<AlertRoot border-size="lg" dismissible />` | `<AlertRoot border-radius="lg" dismissible dismiss-label="Hide" @dismiss="visible = false" />` |
| `<Button to="/docs" :label="text" />` | `<Button href="/docs">{{ text }}</Button>` |
| `<FlyoutRoot direction="left" icon="icon icon-check-bold" />` | `<FlyoutRoot align="start" icon="check-bold" aria-label="Confirm" />` |
| `<FlyoutDropdown direction="right" />` | `<FlyoutDropdown align="end" />` |
| `<ListItem content="No marker" />` | `<ListItem :icon="false" content="No marker" />` |
| `<ProgressRoot :model-value="n" v-slot="{ modelValue }">{{ modelValue }}</ProgressRoot>` | `<ProgressRoot :value="n" v-slot="{ value }">{{ value }}</ProgressRoot>` |
| `<TabRoot model-value="first" />` for local selection | `<TabRoot default-value="first" />` |
| `change.direction === 'prev' ? back() : forward()` | `if (change.direction) move(change.direction)` |

Alert emits dismiss and stays visible until the parent hides it. Its dismissLabel defaults to “Dismiss alert”. Card retains borderSize for width. For older apps replace `<CardRoot border-color="red" />` with `<CardRoot :css="{ root: css.raw({ borderColor: 'red.500' }) }" />`.

Button uses a native anchor. Its default slot replaces the label and preserves the icon. The label still supplies a plain tooltip. Forward the async handler directly with `@click="save"` to preserve pending state.

Flyout alignment follows writing direction and defaults to start. The dropdown inherits the root alignment. Visible trigger content names the button unless you supply a plain ariaLabel. ListItem now shows a state icon by default, just like rows from ListRoot. A string selects an icon.

Progress is display-only. Both default and value slots receive `{ value, max, percentage }` with the same clamped value and positive maximum as ARIA. An invalid max becomes 100. Null means indeterminate, with percentage 0.

TabRoot honors the parent’s modelValue even if the parent rejects an update. Use `v-model` for two-way selection. Both update:modelValue and change report requests. Direction compares rendered positions, including slotted tabs, and is omitted when either position is unknown.

## Native form submission

Previously `<FormPrompt action="/send" id="draft" name="draft" @submit="save" />` canceled submission and called `save(form)`. Now the browser submits by default. Keep action for a native destination. Action, id and name are optional. To handle submission locally, cancel the native event synchronously.

```vue
<script setup lang="ts">
import { FormPrompt, useFormData } from '@webflare/ui'

function save(event: SubmitEvent) {
  event.preventDefault()
  const form = event.currentTarget
  if (!(form instanceof HTMLFormElement)) return
  const values = useFormData(form).getValues()
  // Read values?.message from the uncontrolled textarea.
}
</script>

<template>
  <FormPrompt @submit="save" />
</template>
```

## Slot names, style targets and event types

| Before | After |
| --- | --- |
| HeroLead and PricingCardHeader `#prepend`, `#append` | `#before`, `#after` |
| CarouselRoot `#carousel-before`, `#carousel-after` | `#before`, `#after` |
| `<TabRoot :css="{ root: bar }" />` | `<TabRoot :css="{ list: bar }" />` |
| FieldSwitch or FieldUrl `:css="{ root: inner }"` | `:css="{ group: inner }"` |
| Button `:css="{ root: css.raw({ bg: 'primary' }) }"` | Equivalent `:css="{ root: css.raw({ backgroundColor: 'primary' }) }"` |
| `ChangeDetails<CarouselPageChangeReason>` | `CarouselPageChangeDetails` from `@webflare/ui` |
| `ChangeDetails<CarouselPlayingChangeReason>` | `CarouselPlayingChangeDetails` from `@webflare/ui` |

The root key styles the outer rendered element. Dialog uses separate overlay and content keys. PricingCardBody’s replacement slot supplies its own markup. Background and common spacing aliases now replace conflicting recipe keys across modes. Check overrides using bg, bgColor, backgroundColor, px/paddingInline, mx/marginInline and insetX/insetInline in light and dark modes.

Carousel still accepts the SDK controller returned by useCarousel(). The Webflare event contracts preserve reason, optional event, source, cancel() and canceled. Keep direct SDK imports for controller-specific operations.
