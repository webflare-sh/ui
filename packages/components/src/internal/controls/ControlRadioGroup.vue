<script setup lang="ts">
import { computed } from 'vue'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/vue/radio'
import { radioGroupStyles } from './choiceStyles'
import { useFieldControl } from './useFieldControl'
import type { ControlSize, FieldOption } from './types'

const props = withDefaults(defineProps<{
  id?: string
  name?: string
  options?: FieldOption[]
  disabled?: boolean
  required?: boolean
  size?: ControlSize
  class?: unknown
}>(), {
  options: () => [],
  size: 'md',
})

const model = defineModel<string | null>()

const { id, describedBy, invalid } = useFieldControl(props)

// The SDK generates a form name to validate required radios as a group.
// Once an unnamed group has a selection, drop that name from submission.
const nativeRequired = computed(() =>
  props.required && (!!props.name || !props.options.some(option => option.value === model.value)),
)

const classes = computed(() => radioGroupStyles({ size: props.size }))
</script>

<template>
  <RadioGroup
    :id="id"
    :name="name || undefined"
    :required="nativeRequired"
    :aria-required="required || undefined"
    :disabled="disabled"
    :value="model ?? null"
    :aria-invalid="invalid"
    :aria-describedby="describedBy"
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
      <span :class="classes.label">{{ option.label }}</span>
    </label>
  </RadioGroup>
</template>
