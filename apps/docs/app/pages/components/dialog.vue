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
      <p>The <code>title</code> and <code>description</code> props render trusted HTML. For custom markup, put the content directly in <code>#title</code> and <code>#description</code>. Webflare supplies both elements and links them to the dialog.</p>
      <p>Cancel leaves the draft unchanged. Confirm updates the parent and closes the panel. The close-icon slot keeps the built-in close button.</p>
      <DocDemo :code="actionsCode">
        <DialogActions />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import <code>Dialog</code> and render <code>Dialog.Root</code>, or import <code>DialogRoot</code> directly from <code>@webflare/ui</code>. In Nuxt, pair a <NuxtLink to="/components/button">Button</NuxtLink> with <code>WfDialogRoot</code>. Bind <code>v-model:open</code> and put actions in the default slot. Set the model to false to dismiss programmatically.</p>
      <p>The modal displays in the browser’s top layer and stays where you placed it in the DOM. Keep it outside surrounding forms so its fields do not submit with them.</p>
    </template>
    <template #api>
      <DocApiSection :parts="dialog" />
    </template>
    <template #accessibility>
      <p>Focus moves into the dialog when it opens. Tab and Shift+Tab stay inside, and the page cannot scroll. The close button, Escape and a backdrop press dismiss the dialog and return focus to the previously focused element.</p>
      <p>Use <code>#header</code> only to replace the entire header. This removes the built-in title and close button. Provide <code>DialogTitle</code> from <code>@ui-sdk/vue/dialog</code> or set <code>aria-label</code> or <code>aria-labelledby</code> on DialogRoot. Include a visible <code>DialogClose</code> or a button that sets the open model to false.</p>
    </template>
  </DocArticle>
</template>
