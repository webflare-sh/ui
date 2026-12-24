<script setup lang="ts">
import { tab } from '~/api/tab'
import TabBasic from '~/examples/tab/TabBasic.vue'
import { snippet as usageCode } from '~/examples/tab/TabBasic.vue?raw'
import TabControlled from '~/examples/tab/TabControlled.vue'
import { snippet as selectionCode } from '~/examples/tab/TabControlled.vue?raw'
import TabCustom from '~/examples/tab/TabCustom.vue'
import { snippet as triggersCode } from '~/examples/tab/TabCustom.vue?raw'

const sections = {
  usage: 'Usage',
  selection: 'Selection and change events',
  triggers: 'Custom vertical triggers',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <p>Set the initial selection with <code>default-value</code> or <code>v-model</code>. Omit both to start with no tab selected.</p>
      <DocDemo :code="usageCode">
        <TabBasic />
      </DocDemo>
    </template>
    <template #selection>
      <p>With <code>modelValue</code>, the parent owns selection and can reject updates. With only <code>defaultValue</code>, the tabs manage selection. Direction follows DOM order, including slotted items, and is omitted when a position is unknown. Bind the selection and render the associated content yourself. Select a different tab to see the direction reported by <code>change</code>.</p>
      <DocDemo :code="selectionCode">
        <TabControlled />
      </DocDemo>
    </template>
    <template #triggers>
      <p>Orientation controls arrow keys. Set the list’s flex direction separately for a vertical layout. This example stops at the ends.</p>
      <DocDemo :code="triggersCode">
        <TabCustom />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import <code>Tab.Root</code> and <code>Tab.Item</code> through the Tab namespace from <code>@webflare/ui</code>. Nuxt exposes WfTabRoot and WfTabItem. The library supplies triggers only. Moving to an earlier trigger emits <code>prev</code> and moving to a later one emits <code>next</code>.</p>
    </template>
    <template #api>
      <DocApiSection :parts="tab" />
    </template>
    <template #accessibility>
      <p>Use Left and Right for horizontal triggers or Up and Down for vertical ones. Arrow keys can focus a disabled tab, but it cannot be selected. Keep labels short and unique. Sanitize untrusted label HTML or use text in the default slot. When building panels, associate each with its trigger and hide inactive content.</p>
    </template>
  </DocArticle>
</template>
