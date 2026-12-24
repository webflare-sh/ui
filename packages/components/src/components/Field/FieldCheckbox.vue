<script setup lang="ts">
/**
 * @component FieldCheckbox
 * @description Checkbox with helper text and error. The label sits next to the box.
 */
import { fieldBaseProps } from './fieldBaseProps'
import FieldBase from './FieldBase.vue'
import ControlCheckbox from '../../internal/controls/ControlCheckbox.vue'
import type { FieldSharedProps } from './types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<FieldSharedProps>(), {
  size: 'md',
})

const model = defineModel<boolean | null>()
</script>

<template>
  <FieldBase v-bind="fieldBaseProps(props, 'inline')">
    <ControlCheckbox
      v-model="model"
      v-bind="$attrs"
      :label="label"
      :name="name"
      :disabled="disabled"
      :required="required"
      :size="size"
      :css="props.css"
      :class="props.class"
    />
  </FieldBase>
</template>
