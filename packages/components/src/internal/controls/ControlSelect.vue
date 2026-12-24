<script setup lang="ts">
import { computed } from 'vue'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/vue/select'
import { contentText } from '../content'
import { controlStyles } from './controlStyles'
import { selectStyles } from './selectStyles'
import { withCss } from '../css'
import type { FieldCss } from '../../components/Field/types'
import { useFieldControl } from './useFieldControl'
import type { ControlSize, ControlValid, FieldOption } from './types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  id?: string
  name?: string
  options?: FieldOption[]
  placeholder?: string | null
  disabled?: boolean
  required?: boolean
  size?: ControlSize
  valid?: ControlValid
  class?: unknown
  css?: FieldCss
}>(), {
  options: () => [],
  size: 'md',
  valid: 'none',
})

const model = defineModel<string | null>()

const selected = computed(() => model.value ? props.options.find(option => option.value === model.value) : undefined)
// Keep the SDK's typeahead and native form labels plain.
const items = computed(() => props.options.map(option => ({ ...option, label: contentText(option.label) })))

const { id, valid, controlAttrs } = useFieldControl(props, 'composite')

function triggerAttrs(attrs: Record<string, unknown>) {
  const bindings = controlAttrs(attrs)
  const label = attrs['aria-label']
  if (bindings['aria-labelledby'] || (typeof label === 'string' && label.trim())) return bindings

  const text = selected.value?.label ?? props.placeholder
  return text?.trim()
    ? { ...bindings, 'aria-labelledby': `${id.value}-value` }
    : { ...bindings, 'aria-label': 'Select an option' }
}

const classes = selectStyles()
</script>

<template>
  <Select
    :value="model || null"
    :items="items"
    :name="name || undefined"
    :required="required"
    :disabled="disabled"
    :loop="false"
    modal
    @update:value="model = $event"
  >
    <SelectTrigger
      v-bind="triggerAttrs($attrs)"
      :class="[withCss(controlStyles.raw({ element: 'select', size, valid }), props.css?.control), props.class]"
    >
      <SelectValue
        :id="`${id}-value`"
        :placeholder="placeholder || undefined"
      >
        <slot
          v-if="selected"
          name="option"
          :option="selected"
        >
          <span v-html="selected.label" />
        </slot>
        <template v-else>
          {{ placeholder }}
        </template>
      </SelectValue>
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
        <SelectItemText>
          <slot
            name="option"
            :option="option"
          >
            <span v-html="option.label" />
          </slot>
        </SelectItemText>
      </SelectItem>
    </SelectContent>
  </Select>
</template>
