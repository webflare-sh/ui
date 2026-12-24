<script setup lang="ts">
import { shallowRef } from 'vue'
import { css } from 'styled-system/css'
import { useFormData } from '@webflare/ui'

const message = shallowRef('')
function preview(event: SubmitEvent) {
  const form = event.currentTarget
  if (!(form instanceof HTMLFormElement)) return
  const { getFormData } = useFormData(form)
  message.value = String(getFormData()?.get('message') || 'Enter a message to preview it.')
}
</script>

<template>
  <WfFormPrompt
    id="draft-preview"
    name="draft"
    action="#usage"
    aria-label="Preview a draft"
    placeholder="Write a draft"
    :css="{ root: css.raw({ width: '100%' }), textarea: css.raw({ _focus: { outline: '2px solid currentColor' } }) }"
    @submit.prevent="preview"
  >
    <template #footer>
      <WfButton
        label="Preview"
        type="submit"
      />
    </template>
  </WfFormPrompt>
  <output :class="css({ overflowWrap: 'anywhere' })">{{ message }}</output>
</template>
