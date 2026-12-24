<script setup lang="ts">
import { flyout } from '~/api/flyout'
import FlyoutBasic from '~/examples/flyout/FlyoutBasic.vue'
import { snippet as usageCode } from '~/examples/flyout/FlyoutBasic.vue?raw'
import FlyoutTrigger from '~/examples/flyout/FlyoutTrigger.vue'
import { snippet as triggerCode } from '~/examples/flyout/FlyoutTrigger.vue?raw'
import FlyoutCustom from '~/examples/flyout/FlyoutCustom.vue'
import { snippet as alignmentCode } from '~/examples/flyout/FlyoutCustom.vue?raw'

const sections = {
  usage: 'Usage',
  trigger: 'Click-only trigger',
  alignment: 'Alignment and styling',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <p>Hover with a mouse to preview. Leaving the trigger and panel starts a 150 ms close delay. Click the trigger during the preview to keep the panel open. Click the trigger again, click outside or press Escape to close it.</p>
      <DocDemo :code="usageCode">
        <FlyoutBasic />
      </DocDemo>
    </template>
    <template #trigger>
      <p>The <code>#trigger</code> slot exposes <code>{ open, toggle, triggerProps }</code>. Bind <code>v-bind="triggerProps"</code> to one native button or <code>WfButton</code>. This supplies click, keyboard and hover handlers, <code>aria-expanded</code>, <code>aria-haspopup</code>, <code>aria-controls</code> while mounted, and the element reference for positioning and focus return.</p>
      <p>Use <code>open</code> to change the label. Do not add <code>@click="toggle"</code> to the bound trigger. It already handles the press.</p>
      <DocDemo :code="triggerCode">
        <FlyoutTrigger />
      </DocDemo>
    </template>
    <template #alignment>
      <p>The panel opens below the trigger when space allows. Use <code>align="start"</code> (default) or <code>align="end"</code> for logical alignment. Pass an icon name such as <code>caret-down</code>. The panel can flip or shift near the viewport edge. Style the built-in button with <code>css.trigger</code> and the custom dropdown with its own CSS map.</p>
      <DocDemo :code="alignmentCode">
        <FlyoutCustom />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import <code>Flyout</code> from <code>@webflare/ui</code> for <code>Flyout.Root</code> and <code>Flyout.Dropdown</code>. Nuxt adds the Wf prefix to FlyoutRoot and FlyoutDropdown. Keep WfFlyoutDropdown in the dropdown slot to preserve positioning and dismissal. The panel uses the browser’s top layer and stays in the local DOM. Clicks inside it bubble to surrounding elements.</p>
    </template>
    <template #api>
      <DocApiSection
        :parts="flyout"
      />
    </template>
    <template #accessibility>
      <p>Hover keeps focus in place. A click or keyboard press on a closed trigger moves focus inside. Escape returns focus to the trigger. Touch and pen users tap to open. Use a keyboard-operable trigger with a plain accessible name. Sanitize untrusted label HTML and set <code>aria-label</code> for an icon-only trigger. For a modal task use <NuxtLink to="/components/dialog">Dialog</NuxtLink>.</p>
    </template>
  </DocArticle>
</template>
