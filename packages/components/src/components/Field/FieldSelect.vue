<script setup lang="ts">
/**
 * @component FieldSelect
 * @description Select with label, helper text, and error.
 */
import { fieldBaseProps } from './fieldBaseProps'
import FieldBase from './FieldBase.vue'
import ControlSelect from '../../internal/controls/ControlSelect.vue'
import type { FieldSharedProps } from './types'
import type { FieldOption } from '../../internal/controls/types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<FieldSharedProps & {
  placeholder?: string | null
  options?: FieldOption[]
}>(), {
  size: 'md',
  options: () => [],
})

const model = defineModel<string | null>()
</script>

<template>
  <FieldBase v-bind="fieldBaseProps(props)">
    <ControlSelect
      v-model="model"
      v-bind="$attrs"
      :placeholder="placeholder"
      :options="options"
      :name="name"
      :disabled="disabled"
      :required="required"
      :size="size"
      :css="props.css"
      :class="props.class"
    />
  </FieldBase>
</template>
