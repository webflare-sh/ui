<script setup lang="ts">
/**
 * @component FieldTextarea
 * @description Textarea with label, helper text, and error.
 */
import { fieldBaseProps } from './fieldBaseProps'
import FieldBase from './FieldBase.vue'
import ControlTextarea from '../../internal/controls/ControlTextarea.vue'
import type { FieldSharedProps } from './types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<FieldSharedProps & {
  placeholder?: string | null
  rows?: number
}>(), {
  size: 'md',
  rows: 5,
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
    <ControlTextarea
      v-model="model"
      v-bind="$attrs"
      :placeholder="placeholder"
      :rows="rows"
      :name="name"
      :disabled="disabled"
      :required="required"
      :size="size"
      :css="props.css"
      :class="props.class"
    />
  </FieldBase>
</template>
