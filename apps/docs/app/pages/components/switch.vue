<script setup lang="ts">
import { switchRoot } from '~/api/switch'
import SwitchBasic from '~/examples/switch/SwitchBasic.vue'
import { snippet as usageCode } from '~/examples/switch/SwitchBasic.vue?raw'
import SwitchStates from '~/examples/switch/SwitchStates.vue'
import { snippet as sizesCode } from '~/examples/switch/SwitchStates.vue?raw'
import SwitchCustom from '~/examples/switch/SwitchCustom.vue'
import { snippet as trackCode } from '~/examples/switch/SwitchCustom.vue?raw'
import SwitchField from '~/examples/switch/SwitchField.vue'
import { snippet as fieldCode } from '~/examples/switch/SwitchField.vue?raw'

const sections = {
  usage: 'Usage',
  sizes: 'Sizes and disabled state',
  track: 'Custom track',
  field: 'Switch with a hint',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <DocDemo :code="usageCode">
        <SwitchBasic />
      </DocDemo>
    </template>
    <template #sizes>
      <p>Disable a setting when it cannot be changed.</p>
      <DocDemo :code="sizesCode">
        <SwitchStates />
      </DocDemo>
    </template>
    <template #track>
      <p>Use <code>&amp;[data-checked]</code> on the track or the thumb. Set the checked background for both color modes and keep the thumb visible.</p>
      <DocDemo :code="trackCode">
        <SwitchCustom />
      </DocDemo>
    </template>
    <template #field>
      <p>Use <NuxtLink to="/components/field#FieldSwitch">FieldSwitch</NuxtLink> when a setting needs helper text or validation.</p>
      <DocDemo :code="fieldCode">
        <SwitchField />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import <code>SwitchRoot</code> or use <code>Switch.Root</code> from <code>@webflare/ui</code>. Use <code>WfSwitchRoot</code> in Nuxt for independent settings. Bind <code>v-model</code> to share the state with other controls.</p>
    </template>
    <template #api>
      <DocApiSection :parts="switchRoot" />
    </template>
    <template #accessibility>
      <p>Use <code>#label</code> to interpolate dynamic text. Give the switch a stable label that describes the setting in either state. Tab moves focus to the control and Space toggles it. Enter submits the surrounding form without changing the switch.</p>
    </template>
  </DocArticle>
</template>
