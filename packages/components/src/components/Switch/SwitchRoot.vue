<script setup lang="ts">
/**
 * @component SwitchRoot
 * @description Standalone switch for product UI. Inside forms prefer FieldSwitch.
 */
import ControlSwitch from '../../internal/controls/ControlSwitch.vue'
import type { SwitchProps } from './types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<SwitchProps>(), {
  size: 'md',
})

const model = defineModel<boolean | null>({ default: false })
</script>

<template>
  <ControlSwitch
    v-bind="{ ...props, ...$attrs }"
    v-model="model"
  >
    <template
      v-if="$slots.label"
      #label
    >
      <slot name="label" />
    </template>
  </ControlSwitch>
</template>
