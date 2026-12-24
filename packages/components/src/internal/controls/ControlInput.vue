<script setup lang="ts">
/**
 * @component ControlInput
 * @description Text input. Reads id, ARIA links, and validity from Field.Base.
 */
import { Input } from '@ui-sdk/vue/input'
import { controlStyles } from './controlStyles'
import { withCss } from '../css'
import type { FieldCss } from '../../components/Field/types'
import { useFieldControl } from './useFieldControl'
import type { ControlInputType, ControlSize, ControlValid } from './types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  type?: ControlInputType
  id?: string
  name?: string
  placeholder?: string | null
  disabled?: boolean
  required?: boolean
  autocomplete?: string | null
  size?: ControlSize
  valid?: ControlValid
  class?: unknown
  css?: FieldCss
}>(), {
  type: 'text',
  size: 'md',
  valid: 'none',
})

const model = defineModel<string | null>()

const { valid, controlAttrs } = useFieldControl(props)
</script>

<template>
  <Input
    v-bind="controlAttrs($attrs)"
    :name="name || undefined"
    :class="[withCss(controlStyles.raw({ size, valid }), props.css?.control), props.class]"
    :type="type"
    :placeholder="placeholder || undefined"
    :value="model ?? ''"
    :disabled="disabled"
    :required="required"
    :autocomplete="autocomplete || undefined"
    @update:value="model = $event"
  />
</template>
