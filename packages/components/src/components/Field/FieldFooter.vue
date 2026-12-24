<script setup lang="ts">
/**
 * Internal: message and error row under a composed field's control.
 * Renders nothing when the field has neither.
 */
import { inject } from 'vue'
import { fieldStyles } from './styles'
import FieldMessage from './FieldMessage.vue'
import FieldError from './FieldError.vue'
import { fieldContextKey } from '../../internal/controls/context'
import { withCss } from '../../internal/css'
import type { FieldBaseCss } from './types'

defineProps<{ css?: FieldBaseCss }>()

const fieldContext = inject(fieldContextKey, null)

const styles = fieldStyles.raw()
</script>

<template>
  <div
    v-if="fieldContext?.message.value || fieldContext?.errorMessage.value || $slots.message || $slots.error"
    :class="withCss(styles.footer, css?.footer)"
  >
    <FieldMessage :css="{ root: css?.message }">
      <template
        v-if="$slots.message"
        #default
      >
        <slot name="message" />
      </template>
    </FieldMessage>
    <FieldError :css="{ root: css?.error }">
      <template
        v-if="$slots.error"
        #default
      >
        <slot name="error" />
      </template>
    </FieldError>
  </div>
</template>
