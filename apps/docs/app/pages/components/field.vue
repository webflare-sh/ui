<script setup lang="ts">
import { field, shared } from '~/api/field'
import FieldValidation from '~/examples/field/FieldValidation.vue'
import { snippet as usageCode } from '~/examples/field/FieldValidation.vue?raw'
import FieldInputs from '~/examples/field/FieldInputs.vue'
import { snippet as inputsCode } from '~/examples/field/FieldInputs.vue?raw'
import FieldChoices from '~/examples/field/FieldChoices.vue'
import { snippet as choicesCode } from '~/examples/field/FieldChoices.vue?raw'
import FieldUrl from '~/examples/field/FieldUrl.vue'
import { snippet as urlCode } from '~/examples/field/FieldUrl.vue?raw'
import FieldComposition from '~/examples/field/FieldComposition.vue'
import { snippet as compositionCode } from '~/examples/field/FieldComposition.vue?raw'

const sections = {
  usage: 'Usage and validation',
  inputs: 'Inputs and textarea',
  choices: 'Select and choices',
  url: 'URL input',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <DocDemo :code="usageCode">
        <FieldValidation />
      </DocDemo>
    </template>
    <template #inputs>
      <p>Use native input attributes such as min or maxlength on FieldInput. A number input still emits a string.</p>
      <DocDemo :code="inputsCode">
        <FieldInputs />
      </DocDemo>
    </template>
    <template #choices>
      <p>Select and RadioGroup use FieldOption objects. Checkbox and Switch bind booleans.</p>
      <DocDemo :code="choicesCode">
        <FieldChoices />
      </DocDemo>
    </template>
    <template #url>
      <p>Toggle the protocol or paste a full address. The model includes the scheme.</p>
      <DocDemo :code="urlCode">
        <FieldUrl />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import Field from @webflare/ui for Field.Input and Field.Base, or import FieldInput and FieldBase directly. Nuxt adds the Wf prefix. For a custom native control, match its ID to FieldBase and connect the message explicitly.</p>
      <DocDemo :code="compositionCode">
        <FieldComposition />
      </DocDemo>
    </template>
    <template #api>
      <DocApiSection
        :parts="field"
        :shared="shared"
      />
    </template>
    <template #accessibility>
      <p>Give controls a visible label and use a fieldset and legend to group choices. The composed fields link helper and error IDs with aria-describedby and mark errors with aria-invalid. FieldError announces errors as alerts. Keep IDs unique and sanitize untrusted messages and errors before rendering HTML.</p>
    </template>
  </DocArticle>
</template>
