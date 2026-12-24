<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/vue/select'
import { controlStyles } from './controlStyles'
import { selectStyles } from './selectStyles'
import { useFieldControl } from './useFieldControl'
import type { ControlSize, ControlValid, FieldOption } from './types'

const props = withDefaults(defineProps<{
  id?: string
  name?: string
  labelledBy?: string
  options?: FieldOption[]
  placeholder?: string | null
  disabled?: boolean
  required?: boolean
  size?: ControlSize
  valid?: ControlValid
  class?: unknown
}>(), {
  options: () => [],
  size: 'md',
  valid: 'none',
})

const model = defineModel<string | null>()

const { id, describedBy, valid, invalid } = useFieldControl(props)

const classes = selectStyles()
</script>

<template>
  <Select
    :value="model || null"
    :items="options"
    :name="name || undefined"
    :required="required"
    :disabled="disabled"
    :loop="false"
    modal
    @update:value="model = $event"
  >
    <!-- Without a Field label, reference the value instead of a missing SDK SelectLabel during SSR. -->
    <SelectTrigger
      :id="id"
      :class="[controlStyles({ element: 'select', size, valid }), props.class]"
      :aria-labelledby="labelledBy || `${id}-value`"
      :aria-invalid="invalid"
      :aria-describedby="describedBy"
    >
      <SelectValue
        :id="`${id}-value`"
        :placeholder="placeholder || undefined"
      />
      <span
        class="icon icon-caret-down-bold"
        aria-hidden="true"
      />
    </SelectTrigger>

    <SelectContent
      side="bottom"
      align="start"
      :side-offset="4"
      :class="classes.content"
    >
      <SelectItem
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        :disabled="option.disabled"
        :class="classes.item"
      >
        <SelectItemIndicator :class="classes.itemIndicator">
          <span
            class="icon icon-check-bold"
            aria-hidden="true"
          />
        </SelectItemIndicator>
        <SelectItemText>{{ option.label }}</SelectItemText>
      </SelectItem>
    </SelectContent>
  </Select>
</template>
