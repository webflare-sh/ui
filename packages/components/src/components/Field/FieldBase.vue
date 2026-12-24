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
import { provide, computed, useId, useSlots, shallowReactive, onBeforeUpdate } from 'vue'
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

// Slot presence, including conditional slots, controls the same ARIA links as props.
const slots = useSlots()
const presence = () => ({ label: !!slots.label, message: !!slots.message, error: !!slots.error })
const hasSlot = shallowReactive(presence())
onBeforeUpdate(() => Object.assign(hasSlot, presence()))

const autoId = useId()
const fieldId = computed(() => props.id || `field-${autoId}`)
const labelId = computed(() => props.label || hasSlot.label ? `${fieldId.value}-label` : undefined)

provide(fieldContextKey, {
  labelId,
  fieldId,
  errorId: computed(() => props.error || hasSlot.error ? `${fieldId.value}-error` : null),
  messageId: computed(() => props.message || hasSlot.message ? `${fieldId.value}-message` : null),
  hasError: computed(() => !!props.error || hasSlot.error),
  errorMessage: computed(() => props.error ?? null),
  message: computed(() => props.message ?? null),
})

const styles = fieldStyles.raw()
</script>

<template>
  <div :class="[withCss(styles.root, props.css?.root), props.class]">
    <FieldLabel
      v-if="label || $slots.label"
      :id="labelId"
      :label="label"
      :disabled="disabled"
      :required="required"
      :css="{ root: css?.label }"
      size="sm"
    >
      <template
        v-if="$slots.label"
        #default
      >
        <slot name="label" />
      </template>
    </FieldLabel>
    <slot />
    <FieldFooter
      v-if="footer || $slots.message || $slots.error"
      :css="css"
    >
      <template
        v-if="$slots.message"
        #message
      >
        <slot name="message" />
      </template>
      <template
        v-if="$slots.error"
        #error
      >
        <slot name="error" />
      </template>
    </FieldFooter>
  </div>
</template>
