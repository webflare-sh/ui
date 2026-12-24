<script setup lang="ts">
/**
 * @component ControlTextarea
 * @description Textarea. Reads id, ARIA links, and validity from Field.Base.
 */
import { Textarea } from '@ui-sdk/vue/textarea'
import { controlStyles } from './controlStyles'
import { withCss } from '../css'
import type { FieldCss } from '../../components/Field/types'
import { useFieldControl } from './useFieldControl'
import type { ControlSize, ControlValid } from './types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  id?: string
  name?: string
  placeholder?: string | null
  disabled?: boolean
  required?: boolean
  rows?: number
  size?: ControlSize
  valid?: ControlValid
  class?: unknown
  css?: FieldCss
}>(), {
  rows: 5,
  size: 'md',
  valid: 'none',
})

const model = defineModel<string | null>()

const { valid, controlAttrs } = useFieldControl(props)
</script>

<template>
  <Textarea
    v-bind="controlAttrs($attrs)"
    :name="name || undefined"
    :class="[withCss(controlStyles.raw({ element: 'textarea', size, valid }), props.css?.control), props.class]"
    :placeholder="placeholder || undefined"
    :value="model ?? ''"
    :disabled="disabled"
    :required="required"
    :rows="rows"
    @update:value="model = $event"
  />
</template>
