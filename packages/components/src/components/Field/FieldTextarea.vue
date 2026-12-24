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
