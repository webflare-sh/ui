<script setup lang="ts">
/**
 * @component FieldUrl
 * @description URL field with a clickable protocol prefix, label, helper text, and error.
 */
import { fieldBaseProps } from './fieldBaseProps'
import FieldBase from './FieldBase.vue'
import ControlUrl from '../../internal/controls/ControlUrl.vue'
import type { FieldSharedProps, FieldUrlCss } from './types'
import type { UrlProtocol } from '../../internal/controls/urlUtils'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<FieldSharedProps & {
  placeholder?: string | null
  autocomplete?: string | null
  defaultProtocol?: UrlProtocol
  css?: FieldUrlCss
}>(), {
  size: 'md',
  autocomplete: 'url',
  defaultProtocol: 'https',
})

const model = defineModel<string | null>()
</script>

<template>
  <FieldBase v-bind="fieldBaseProps(props)">
    <ControlUrl
      v-model="model"
      v-bind="$attrs"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :default-protocol="defaultProtocol"
      :name="name"
      :disabled="disabled"
      :required="required"
      :size="size"
      :css="{ ...css, root: css?.group ?? css?.root, input: { ...css?.input, ...css?.control } }"
      :class="props.class"
    />
  </FieldBase>
</template>
