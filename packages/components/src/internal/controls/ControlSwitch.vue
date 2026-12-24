<script setup lang="ts">
import { computed } from 'vue'
import { Switch, SwitchThumb } from '@ui-sdk/vue/switch'
import NativeTag from '../NativeTag'
import { switchStyles } from './switchStyles'
import FieldRequired from '../../components/Field/FieldRequired.vue'
import { withCss } from '../css'
import { useFieldControl } from './useFieldControl'
import type { SwitchProps } from '../../components/Switch/types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<SwitchProps>(), {
  size: 'md',
})

const model = defineModel<boolean | null>({ default: false })

const { id, invalid, controlAttrs } = useFieldControl(props)

const styles = computed(() => switchStyles.raw({ size: props.size }))
</script>

<template>
  <NativeTag
    :for="(label || $slots.label) ? id : undefined"
    :as="(label || $slots.label) ? 'label' : 'div'"
    :class="withCss(styles.root, props.css?.root)"
    :data-disabled="disabled ? '' : undefined"
  >
    <Switch
      v-bind="controlAttrs($attrs)"
      :name="name || undefined"
      :required="required"
      :disabled="disabled"
      :checked="model === true"
      :data-invalid="invalid ? '' : undefined"
      :class="[withCss(styles.track, props.css?.track), props.class]"
      @update:checked="model = $event"
    >
      <SwitchThumb :class="withCss(styles.thumb, props.css?.thumb)" />
    </Switch>
    <span
      v-if="label || $slots.label"
      :class="withCss(styles.label, props.css?.label)"
    >
      <slot name="label"><span v-html="label" /></slot>
      <FieldRequired v-if="required" />
    </span>
  </NativeTag>
</template>
