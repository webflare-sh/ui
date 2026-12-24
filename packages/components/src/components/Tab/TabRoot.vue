<script setup lang="ts">
import { Tabs, TabsList } from '@ui-sdk/vue/tabs'
import { shallowRef, watch } from 'vue'
import { tabStyles } from './styles'
import { withCss } from '../../internal/css'
import TabItem from './TabItem.vue'
import type { TabChangePayload, TabItemData, TabRootCss } from './types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  ariaLabel?: string
  ariaLabelledby?: string
  modelValue?: string
  defaultValue?: string
  orientation?: 'horizontal' | 'vertical'
  loop?: boolean
  items?: TabItemData[]
  css?: TabRootCss
}>(), {
  orientation: 'horizontal',
  loop: true,
  items: () => [] as TabItemData[],
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'change': [payload: TabChangePayload]
}>()

// A controlled null keeps the SDK from selecting the first enabled tab.
const internalValue = shallowRef(props.modelValue ?? props.defaultValue ?? null)

watch(() => props.modelValue, (value) => {
  internalValue.value = value ?? null
})

const styles = tabStyles.raw()

const handleUpdate = (value: string | null) => {
  if (value === null) return

  const oldValue = internalValue.value
  const oldIndex = props.items.findIndex(i => i.value === oldValue)
  const newIndex = props.items.findIndex(i => i.value === value)
  const direction: 'prev' | 'next'
    = oldIndex !== -1 && newIndex !== -1 && newIndex < oldIndex ? 'prev' : 'next'
  internalValue.value = value
  emit('update:modelValue', value)
  emit('change', { value, direction })
}
</script>

<template>
  <Tabs
    v-bind="$attrs"
    :value="internalValue"
    :orientation="orientation"
    :loop="loop"
    @update:value="handleUpdate"
  >
    <TabsList
      :aria-label="ariaLabel"
      :aria-labelledby="ariaLabelledby"
      :class="withCss(styles.root, props.css?.root)"
    >
      <TabItem
        v-for="item in items"
        :key="item.value"
        :value="item.value"
        :label="item.label"
        :icon="item.icon"
        :disabled="item.disabled"
      />
      <slot />
    </TabsList>
  </Tabs>
</template>
