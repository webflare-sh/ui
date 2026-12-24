<script setup lang="ts">
/**
 * @component FieldSwitch
 * @description Switch with helper text and error. The label sits next to the switch.
 */
import { fieldBaseProps } from './fieldBaseProps'
import FieldBase from './FieldBase.vue'
import ControlSwitch from '../../internal/controls/ControlSwitch.vue'
import type { FieldSharedProps, FieldSwitchCss } from './types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<FieldSharedProps & {
  css?: FieldSwitchCss
}>(), {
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
    <ControlSwitch
      v-model="model"
      v-bind="$attrs"
      :label="label"
      :name="name"
      :disabled="disabled"
      :required="required"
      :size="size"
      :css="{ ...css, root: css?.group, track: { ...css?.track, ...css?.control } }"
      :class="props.class"
    >
      <template
        v-if="$slots.label"
        #label
      >
        <slot name="label" />
      </template>
    </ControlSwitch>
  </FieldBase>
</template>
