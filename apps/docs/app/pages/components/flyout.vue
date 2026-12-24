<script setup lang="ts">
import { flyout, composables } from '~/api/flyout'
import FlyoutBasic from '~/examples/flyout/FlyoutBasic.vue'
import { snippet as usageCode } from '~/examples/flyout/FlyoutBasic.vue?raw'
import FlyoutTrigger from '~/examples/flyout/FlyoutTrigger.vue'
import { snippet as triggerCode } from '~/examples/flyout/FlyoutTrigger.vue?raw'
import FlyoutCustom from '~/examples/flyout/FlyoutCustom.vue'
import { snippet as alignmentCode } from '~/examples/flyout/FlyoutCustom.vue?raw'
import FlyoutState from '~/examples/flyout/FlyoutState.vue'
import { snippet as stateCode } from '~/examples/flyout/FlyoutState.vue?raw'

const sections = {
  usage: 'Usage',
  trigger: 'Click-only trigger',
  alignment: 'Alignment and styling',
  state: 'Using useFlyout',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <p>Hover to preview, then click to keep the panel open. Click the trigger again, click outside or press Escape to close it.</p>
      <DocDemo :code="usageCode">
        <FlyoutBasic />
      </DocDemo>
    </template>
    <template #trigger>
      <p>Supply one button in the trigger slot. It receives the click behavior automatically.</p>
      <DocDemo :code="triggerCode">
        <FlyoutTrigger />
      </DocDemo>
    </template>
    <template #alignment>
      <p>Align each panel with the nearest edge of its trigger. Style the built-in button with <code>css.trigger</code> and the custom dropdown with its own CSS map.</p>
      <DocDemo :code="alignmentCode">
        <FlyoutCustom />
      </DocDemo>
    </template>
    <template #state>
      <p>This inline disclosure uses <a href="#useFlyout">useFlyout</a> for pointer listeners and pinning. Press Escape to dismiss it.</p>
      <DocDemo :code="stateCode">
        <FlyoutState />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import <code>Flyout</code> from <code>@webflare/ui</code> for <code>Flyout.Root</code> and <code>Flyout.Dropdown</code>. Nuxt adds the Wf prefix to FlyoutRoot and FlyoutDropdown. Keep WfFlyoutDropdown in the dropdown slot to preserve positioning and dismissal. Allow room below the trigger and avoid clipping ancestors.</p>
    </template>
    <template #api>
      <DocApiSection
        :parts="flyout"
        :composables="composables"
      />
    </template>
    <template #accessibility>
      <p>Hover keeps focus in place. Touch and pen users tap to open. Use a keyboard-operable trigger with a plain accessible name. Sanitize untrusted label HTML and set <code>aria-label</code> explicitly when the label contains markup. For a modal task use <NuxtLink to="/components/dialog">Dialog</NuxtLink>.</p>
    </template>
  </DocArticle>
</template>
