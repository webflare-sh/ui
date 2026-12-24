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
    >
      <template
        v-if="$slots.label"
        #label
      >
        <slot name="label" />
      </template>
    </ControlCheckbox>
  </FieldBase>
</template>
