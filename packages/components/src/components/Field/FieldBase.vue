<script setup lang="ts">
/**
 * @component FieldBase
 * @description Wrapper for composing a field from a label, a control, a message, and an error.
 * Provides the field context: generated ids, ARIA links, and validity.
 *
 * In CustomEmailInput, call const { controlAttrs } = useField() and put
 * v-bind="controlAttrs($attrs)" on the native input with inheritAttrs disabled.
 *
 * @example
 * <Field.Base :error="emailError" message="We'll never share your email">
 *   <Field.Label label="Email" />
 *   <CustomEmailInput v-model="email" />
 *   <Field.Message />
 *   <Field.Error />
 * </Field.Base>
 */
import { provide, computed, useId } from 'vue'
import { withCss } from '../../internal/css'
import FieldLabel from './FieldLabel.vue'
import FieldFooter from './FieldFooter.vue'
import type { FieldBaseCss } from './types'
import { fieldStyles } from './styles'
import { fieldContextKey } from '../../internal/controls/context'

const props = withDefaults(defineProps<{
  id?: string
  label?: string | null
  disabled?: boolean
  required?: boolean
  footer?: boolean
  css?: FieldBaseCss
  error?: string | null
  message?: string | null
  class?: unknown
}>(), {
  error: null,
  message: null,
})

const autoId = useId()
const fieldId = computed(() => props.id || `field-${autoId}`)
const labelId = computed(() => props.label ? `${fieldId.value}-label` : undefined)

provide(fieldContextKey, {
  labelId,
  fieldId,
  errorId: computed(() => props.error ? `${fieldId.value}-error` : null),
  messageId: computed(() => props.message ? `${fieldId.value}-message` : null),
  hasError: computed(() => !!props.error),
  errorMessage: computed(() => props.error ?? null),
  message: computed(() => props.message ?? null),
})

const styles = fieldStyles.raw()
</script>

<template>
  <div :class="[withCss(styles.root, props.css?.root), props.class]">
    <FieldLabel
      v-if="label"
      :id="labelId"
      :label="label"
      :disabled="disabled"
      :required="required"
      :css="{ root: css?.label }"
      size="sm"
    />
    <slot />
    <FieldFooter
      v-if="footer"
      :css="css"
    />
  </div>
</template>
