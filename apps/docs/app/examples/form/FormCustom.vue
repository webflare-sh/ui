<script setup lang="ts">
import { shallowRef } from 'vue'
import { css } from 'styled-system/css'

const submitted = shallowRef(false)
</script>

<template>
  <WfFormPrompt
    id="feedback"
    name="feedback"
    action="#custom"
    aria-label="Feedback"
    :css="{ root: css.raw({ width: '100%' }) }"
    @submit.prevent="submitted = true"
  >
    <template #textarea>
      <WfFieldTextarea
        label="Your suggestion"
        name="suggestion"
        :rows="3"
        message="Describe one change that would help you."
        required
        @update:model-value="submitted = false"
      />
    </template>
    <template #footer>
      <WfButton
        label="Save suggestion"
        type="submit"
      />
      <output v-if="submitted">Suggestion saved locally.</output>
    </template>
  </WfFormPrompt>
</template>
