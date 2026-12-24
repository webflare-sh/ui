<script setup lang="ts">
/**
 * @component FieldSelect
 * @description Select with label, helper text, and error.
 */
import { useId } from 'vue'
import FieldBase from './FieldBase.vue'
import FieldLabel from './FieldLabel.vue'
import FieldFooter from './FieldFooter.vue'
import ControlSelect from '../../internal/controls/ControlSelect.vue'
import type { FieldSharedProps } from './types'
import type { FieldOption } from '../../internal/controls/types'

const props = withDefaults(defineProps<FieldSharedProps & {
  placeholder?: string | null
  options?: FieldOption[]
}>(), {
  size: 'md',
  options: () => [],
})

const model = defineModel<string | null>()
const labelId = useId()
</script>

<template>
  <FieldBase
    :id="id || undefined"
    :error="error"
    :message="message"
  >
    <FieldLabel
      v-if="label"
      :id="labelId"
      :disabled="disabled"
      :label="label"
      :required="required"
      size="sm"
    />

    <ControlSelect
      v-model="model"
      :labelled-by="label ? labelId : undefined"
      :placeholder="placeholder"
      :options="options"
      :name="name"
      :disabled="disabled"
      :required="required"
      :size="size"
      :class="props.class"
    />

    <FieldFooter />
  </FieldBase>
</template>
