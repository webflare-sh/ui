<script setup lang="ts">
import { computed } from 'vue'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/vue/checkbox'
import { checkboxStyles } from './choiceStyles'
import { useFieldControl } from './useFieldControl'
import type { ControlSize } from './types'

const props = withDefaults(defineProps<{
  id?: string
  name?: string
  label?: string | null
  disabled?: boolean
  required?: boolean
  size?: ControlSize
  class?: unknown
}>(), {
  size: 'md',
})

const model = defineModel<boolean | null>({ default: false })

const { id, describedBy, invalid } = useFieldControl(props)

const classes = computed(() => checkboxStyles({ size: props.size }))
</script>

<template>
  <label
    :class="[classes.root, props.class]"
    :data-disabled="disabled ? '' : undefined"
  >
    <Checkbox
      :id="id"
      :name="name || undefined"
      :required="required"
      :disabled="disabled"
      :checked="model === true"
      :aria-invalid="invalid"
      :aria-describedby="describedBy"
      :class="classes.control"
      @update:checked="model = $event === true"
    >
      <CheckboxIndicator :class="classes.indicator">
        <span
          class="icon icon-check-bold"
          aria-hidden="true"
        />
      </CheckboxIndicator>
    </Checkbox>
    <span
      v-if="label"
      :class="classes.label"
    >{{ label }}</span>
  </label>
</template>
