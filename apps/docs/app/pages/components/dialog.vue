<script setup lang="ts">
import { dialog } from '~/api/dialog'
import DialogBasic from '~/examples/dialog/DialogBasic.vue'
import { snippet as usageCode } from '~/examples/dialog/DialogBasic.vue?raw'
import DialogActions from '~/examples/dialog/DialogActions.vue'
import { snippet as actionsCode } from '~/examples/dialog/DialogActions.vue?raw'

const sections = {
  usage: 'Usage',
  actions: 'Actions and styling',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <DocDemo :code="usageCode">
        <DialogBasic />
      </DocDemo>
    </template>
    <template #actions>
      <p>Cancel leaves the draft unchanged. Confirm updates the parent and closes the panel. The close-icon slot keeps the built-in close button.</p>
      <DocDemo :code="actionsCode">
        <DialogActions />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import <code>Dialog</code> and render <code>Dialog.Root</code>, or import <code>DialogRoot</code> directly from <code>@webflare/ui</code>. In Nuxt, pair a <NuxtLink to="/components/button">Button</NuxtLink> with <code>WfDialogRoot</code>. Bind <code>v-model:open</code> and put actions in the default slot. Set the model to false to dismiss programmatically.</p>
    </template>
    <template #api>
      <DocApiSection :parts="dialog" />
    </template>
    <template #accessibility>
      <p>Provide a title and description. Tab and Shift+Tab move within the modal. Escape dismisses it. Keep a visible close action and return focus to the opener when the task ends. If replacing the header, supply the accessible title, description and close control yourself.</p>
    </template>
  </DocArticle>
</template>
