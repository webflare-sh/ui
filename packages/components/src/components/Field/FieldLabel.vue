<script setup lang="ts">
/**
 * @component FieldLabel
 * @description Field label with size variants and a required mark.
 * Points at the control through `for` or the Field.Base context.
 */
import { inject, computed } from 'vue'
import { Label } from '@ui-sdk/vue/label'
import { withCss } from '../../internal/css'
import type { FieldPartCss } from './types'
import { fieldStyles } from './styles'
import FieldRequired from './FieldRequired.vue'
import { fieldContextKey } from '../../internal/controls/context'

const props = withDefaults(defineProps<{
  label?: string | null
  for?: string
  size?: 'sm' | 'md' | 'lg'
  required?: boolean
  disabled?: boolean
  class?: unknown
  css?: FieldPartCss
}>(), {
  size: 'md',
})

const fieldContext = inject(fieldContextKey, null)

const htmlFor = computed(() => props.for || fieldContext?.fieldId.value || undefined)

const styles = computed(() => fieldStyles.raw({ size: props.size }))
</script>

<template>
  <Label
    :for="htmlFor"
    :class="[withCss(styles.label, props.css?.root), props.class]"
    :aria-disabled="props.disabled || undefined"
  >
    <slot><span v-html="props.label" /></slot>
    <FieldRequired v-if="props.required" />
  </Label>
</template>
