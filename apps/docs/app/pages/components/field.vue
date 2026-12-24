<script setup lang="ts">
import { field, shared, composables } from '~/api/field'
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
      <p>Pass native attributes such as min on FieldInput or maxlength on FieldInput and FieldTextarea. A number input still emits a string.</p>
      <DocDemo :code="inputsCode">
        <FieldInputs />
      </DocDemo>
    </template>
    <template #choices>
      <p>Select and RadioGroup take <code>FieldOption</code> objects. Use the <code>#option</code> slot to interpolate option text. Pass a label or use <code>#label</code> to name the select trigger or radio group before hydration. Set the Select model to <code>null</code> or an empty string to show the placeholder. Use nonempty option values.</p>
      <p>The Select list opens below the start of the trigger with a 4px gap when space allows. It locks page scrolling while open. Arrow keys stop at either end and Escape cancels the choice.</p>
      <p>Checkbox and Switch bind booleans. A checked control with a name submits <code>on</code>. Space toggles the control and Enter submits the form without toggling.</p>
      <DocDemo :code="choicesCode">
        <FieldChoices />
      </DocDemo>
    </template>
    <template #url>
      <p>Toggle the protocol or paste a full address. The model and the single submitted value include the scheme. Disabling the field also disables its hidden input.</p>
      <DocDemo :code="urlCode">
        <FieldUrl />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import Field from @webflare/ui for Field.Input and Field.Base, or import FieldInput and FieldBase directly. Nuxt adds the Wf prefix. Use <code>useField()</code> in a child of FieldBase to connect a custom control to its label and feedback. Each composed field such as FieldInput already creates its own FieldBase.</p>
      <DocDemo :code="compositionCode">
        <FieldComposition />
      </DocDemo>
    </template>
    <template #api>
      <DocApiSection
        :parts="field"
        :shared="shared"
        :composables="composables"
      />
    </template>
    <template #accessibility>
      <p>Give controls a visible label and use a fieldset and legend to group choices. Native attributes and listeners reach the control. The composed fields merge your aria-describedby with helper and error IDs and mark errors with aria-invalid. Select and RadioGroup include the visible label in aria-labelledby. FieldError announces errors as alerts. Use <code>#message</code> and <code>#error</code> for escaped text. A supplied error slot marks the field invalid, so put <code>v-if</code> on the slot for conditional errors.</p>
    </template>
  </DocArticle>
</template>
