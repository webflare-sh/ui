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
    <ControlSwitch
      v-model="model"
      v-bind="$attrs"
      :label="label"
      :name="name"
      :disabled="disabled"
      :required="required"
      :size="size"
      :css="{ ...css, root: css?.group ?? css?.root, track: { ...css?.track, ...css?.control } }"
      :class="props.class"
    />
  </FieldBase>
</template>
