<script setup lang="ts">
import { list } from '~/api/list'
import ListBasic from '~/examples/list/ListBasic.vue'
import { snippet as usageCode } from '~/examples/list/ListBasic.vue?raw'
import ListStates from '~/examples/list/ListStates.vue'
import { snippet as statesCode } from '~/examples/list/ListStates.vue?raw'
import ListCustom from '~/examples/list/ListCustom.vue'
import { snippet as markersCode } from '~/examples/list/ListCustom.vue?raw'

const sections = {
  usage: 'Usage',
  states: 'States and sizes',
  markers: 'Custom markers',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <DocDemo :code="usageCode">
        <ListBasic />
      </DocDemo>
    </template>
    <template #states>
      <p>Each row can override the list’s state and size. The <code>default</code> state shows a neutral caret. The <NuxtLink to="/docs/tokens#spacing">icon size tokens</NuxtLink> <code>sizes.icon.sm</code>, <code>sizes.icon.md</code> and <code>sizes.icon.lg</code> set the diameter of the marker circle.</p>
      <DocDemo :code="statesCode">
        <ListStates />
      </DocDemo>
    </template>
    <template #markers>
      <p>Explicit children inherit size and state. State icons appear by default. Pass <code>:icon="false"</code> to hide one or use the marker slot for custom content.</p>
      <DocDemo :code="markersCode">
        <ListCustom />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import <code>ListRoot</code> and <code>ListItem</code> or use <code>List.Root</code> and <code>List.Item</code> from <code>@webflare/ui</code>. Nuxt adds the Wf prefix. The root icon prop applies to generated rows. For custom markup, put WfListItem children in the default slot.</p>
    </template>
    <template #api>
      <DocApiSection :parts="list" />
    </template>
    <template #accessibility>
      <p>Keep list entries as direct children of the list. Describe outcomes in words as well as icons. Only pass trusted HTML to content. Use ordinary slot interpolation for user text.</p>
    </template>
  </DocArticle>
</template>
