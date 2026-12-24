<script setup lang="ts">
/**
 * @component FieldInput
 * @description Text input with label, helper text, and error. Native input attributes fall through to the input.
 */
import { fieldBaseProps } from './fieldBaseProps'
import FieldBase from './FieldBase.vue'
import ControlInput from '../../internal/controls/ControlInput.vue'
import type { FieldSharedProps } from './types'
import type { ControlInputType } from '../../internal/controls/types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<FieldSharedProps & {
  type?: ControlInputType
  placeholder?: string | null
  autocomplete?: string | null
}>(), {
  size: 'md',
  type: 'text',
})

const model = defineModel<string | null>()
</script>

<template>
  <FieldBase v-bind="fieldBaseProps(props)">
    <template
      v-if="$slots.label"
      #label
    >
      <slot name="label" />
    </template>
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
    <ControlInput
      v-model="model"
      v-bind="$attrs"
      :type="type"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :name="name"
      :disabled="disabled"
      :required="required"
      :size="size"
      :css="props.css"
      :class="props.class"
    />
  </FieldBase>
</template>
