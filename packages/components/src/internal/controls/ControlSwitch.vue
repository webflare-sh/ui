<script setup lang="ts">
import { computed } from 'vue'
import { Switch, SwitchThumb } from '@ui-sdk/vue/switch'
import NativeTag from '../NativeTag'
import { switchStyles } from './switchStyles'
import { withCss } from '../css'
import { useFieldControl } from './useFieldControl'
import type { SwitchCss } from '../../components/Switch/types'
import type { ControlSize } from './types'

const props = withDefaults(defineProps<{
  id?: string
  name?: string
  label?: string | null
  disabled?: boolean
  required?: boolean
  size?: ControlSize
  css?: SwitchCss
  class?: unknown
}>(), {
  size: 'md',
})

const model = defineModel<boolean | null>({ default: false })

const { id, describedBy, invalid } = useFieldControl(props)

const styles = computed(() => switchStyles.raw({ size: props.size }))
</script>

<template>
  <NativeTag
    :as="label ? 'label' : 'div'"
    :class="[withCss(styles.root, props.css?.root), props.class]"
    :data-disabled="disabled ? '' : undefined"
  >
    <Switch
      :id="id"
      :name="name || undefined"
      :required="required"
      :disabled="disabled"
      :checked="model === true"
      :aria-invalid="invalid"
      :aria-describedby="describedBy"
      :data-invalid="invalid ? '' : undefined"
      :class="withCss(styles.track, props.css?.track)"
      @update:checked="model = $event"
    >
      <SwitchThumb :class="withCss(styles.thumb, props.css?.thumb)" />
    </Switch>
    <span
      v-if="label"
      :class="withCss(styles.label, props.css?.label)"
    >{{ label }}</span>
  </NativeTag>
</template>
