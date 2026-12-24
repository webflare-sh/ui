<script setup lang="ts">
import { computed } from 'vue'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/vue/checkbox'
import { checkboxStyles } from './choiceStyles'
import FieldRequired from '../../components/Field/FieldRequired.vue'
import { withCss } from '../css'
import type { FieldCss } from '../../components/Field/types'
import { useFieldControl } from './useFieldControl'
import type { ControlSize } from './types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  id?: string
  name?: string
  label?: string | null
  disabled?: boolean
  required?: boolean
  size?: ControlSize
  class?: unknown
  css?: FieldCss
}>(), {
  size: 'md',
})

const model = defineModel<boolean | null>({ default: false })

const { id, controlAttrs } = useFieldControl(props)

const styles = computed(() => checkboxStyles.raw({ size: props.size }))
</script>

<template>
  <label
    :for="id"
    :class="withCss(styles.root)"
    :data-disabled="disabled ? '' : undefined"
  >
    <Checkbox
      v-bind="controlAttrs($attrs)"
      :name="name || undefined"
      :required="required"
      :disabled="disabled"
      :checked="model === true"
      :class="[withCss(styles.control, css?.control), props.class]"
      @update:checked="model = $event === true"
    >
      <CheckboxIndicator :class="withCss(styles.indicator)">
        <span
          class="icon icon-check-bold"
          aria-hidden="true"
        />
      </CheckboxIndicator>
    </Checkbox>
    <span
      v-if="label || $slots.label"
      :class="withCss(styles.label, css?.label)"
    >
      <slot name="label"><span v-html="label" /></slot>
      <FieldRequired v-if="required" />
    </span>
  </label>
</template>
