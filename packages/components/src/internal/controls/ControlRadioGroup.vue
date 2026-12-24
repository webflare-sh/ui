<script setup lang="ts">
import { computed } from 'vue'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/vue/radio'
import { radioGroupStyles } from './choiceStyles'
import { withCss } from '../css'
import type { FieldCss } from '../../components/Field/types'
import { useFieldControl } from './useFieldControl'
import type { ControlSize, FieldOption } from './types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  id?: string
  name?: string
  options?: FieldOption[]
  disabled?: boolean
  required?: boolean
  size?: ControlSize
  class?: unknown
  css?: FieldCss
}>(), {
  options: () => [],
  size: 'md',
})

const model = defineModel<string | null>()

const { invalid, controlAttrs } = useFieldControl(props, 'composite')

// The SDK generates a form name to validate required radios as a group.
// Once an unnamed group has a selection, drop that name from submission.
const nativeRequired = computed(() =>
  props.required && (!!props.name || !props.options.some(option => option.value === model.value)),
)

const classes = computed(() => {
  const styles = radioGroupStyles.raw({ size: props.size })
  return {
    root: withCss(styles.root, props.css?.control),
    item: withCss(styles.item),
    control: withCss(styles.control),
    indicator: withCss(styles.indicator),
    label: withCss(styles.label),
  }
})
</script>

<template>
  <RadioGroup
    v-bind="controlAttrs($attrs)"
    :name="name || undefined"
    :required="nativeRequired"
    :aria-required="required || undefined"
    :disabled="disabled"
    :value="model ?? null"
    :class="[classes.root, props.class]"
    @update:value="model = $event"
  >
    <label
      v-for="option in options"
      :key="option.value"
      :class="classes.item"
      :data-disabled="disabled || option.disabled ? '' : undefined"
    >
      <Radio
        :value="option.value"
        :disabled="disabled || option.disabled"
        :aria-invalid="invalid"
        :class="classes.control"
      >
        <RadioIndicator :class="classes.indicator" />
      </Radio>
      <span :class="classes.label"><slot
        name="option"
        :option="option"
      ><span v-html="option.label" /></slot></span>
    </label>
  </RadioGroup>
</template>
