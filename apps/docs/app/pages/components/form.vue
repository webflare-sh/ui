<script setup lang="ts">
import { form, composables } from '~/api/form'
import FormBasic from '~/examples/form/FormBasic.vue'
import { snippet as usageCode } from '~/examples/form/FormBasic.vue?raw'
import FormFooter from '~/examples/form/FormFooter.vue'
import { snippet as footerCode } from '~/examples/form/FormFooter.vue?raw'
import FormCustom from '~/examples/form/FormCustom.vue'
import { snippet as customCode } from '~/examples/form/FormCustom.vue?raw'

const sections = {
  usage: 'Usage',
  footer: 'Footer inputs and actions',
  custom: 'Custom textarea',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <p>By default the browser submits the form. For a local preview, <code>@submit.prevent</code> cancels navigation. Read <code>event.currentTarget</code> during the submit handler. The built-in UI SDK textarea is uncontrolled. Enter inserts a line break. The submit handler reads the text by its name, <code>message</code>.</p>
      <DocDemo :code="usageCode">
        <FormBasic />
      </DocDemo>
    </template>
    <template #footer>
      <p>Add a named field beside the action. <a href="#useFormData">useFormData</a> reads the current values without a network request. Use the field names to read selections and checked values. Disabled controls are omitted.</p>
      <DocDemo :code="footerCode">
        <FormFooter />
      </DocDemo>
    </template>
    <template #custom>
      <p>Use the textarea slot to add a required field with a visible label and a hint.</p>
      <DocDemo :code="customCode">
        <FormCustom />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import <code>Form</code> from <code>@webflare/ui</code> for <code>Form.Prompt</code> and <code>Form.PromptFooter</code>. Nuxt registers WfFormPrompt and WfFormPromptFooter. Place the footer inside the prompt so its controls belong to the same form. Both parts use native form controls without a form-level model.</p>
    </template>
    <template #api>
      <DocApiSection
        :parts="form"
        :composables="composables"
      />
    </template>
    <template #accessibility>
      <p>Give the form an accessible name and each control a visible label. The built-in textarea uses ariaLabel, then the placeholder, then “Message” as its accessible name. Use a labeled <NuxtLink to="/components/field#FieldTextarea">FieldTextarea</NuxtLink> for permanent instructions. Announce results with an output or alert.</p>
    </template>
  </DocArticle>
</template>
