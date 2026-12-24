<script setup lang="ts">
import { shallowRef } from 'vue'
import { css } from 'styled-system/css'
import { useFormData } from '@webflare/ui'

const summary = shallowRef('')
function save(event: SubmitEvent) {
  const form = event.currentTarget
  if (!(form instanceof HTMLFormElement)) return
  const data = useFormData(form).getValues()
  if (data) summary.value = `Saved locally for ${data.version} — ${data.message}`
}
</script>

<template>
  <WfFormPrompt
    id="release-note"
    name="note"
    action="#footer"
    aria-label="Release note"
    placeholder="What changed?"
    :css="{ root: css.raw({ width: '100%' }), textarea: css.raw({ _focus: { outline: '2px solid currentColor' } }) }"
    @submit.prevent="save"
  >
    <template #alert>
      <WfAlertRoot
        v-if="summary"
        variant="success"
        :css="{ icon: css.raw({ color: 'neutral' }), description: css.raw({ color: 'neutral', overflowWrap: 'anywhere' }) }"
        :messages="[{ description: summary }]"
      >
        <template #description="{ message }">
          {{ message.description }}
        </template>
      </WfAlertRoot>
    </template>
    <template #footer>
      <WfFormPromptFooter>
        <template #inputs>
          <WfFieldInput
            label="Version"
            name="version"
            placeholder="1.0"
            required
          />
        </template>
        <template #action>
          <WfButton
            label="Save note"
            type="submit"
            color="primary"
          />
        </template>
      </WfFormPromptFooter>
    </template>
  </WfFormPrompt>
</template>
