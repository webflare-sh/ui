<script setup lang="ts">
import { Tabs, TabsList } from '@ui-sdk/vue/tabs'
import { computed, shallowRef, useTemplateRef } from 'vue'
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
const internalValue = shallowRef(props.modelValue === undefined ? props.defaultValue ?? null : null)
const selected = computed(() => props.modelValue ?? internalValue.value)
const list = useTemplateRef<InstanceType<typeof TabsList>>('list')

function directionTo(value: string): TabChangePayload['direction'] {
  const element: HTMLElement | undefined = list.value?.$el
  if (!element || selected.value === null) return
  const tabs = Array.from(element.querySelectorAll<HTMLElement>('[role="tab"][data-tab-value]'))
    .filter(tab => tab.closest('[role="tablist"]') === element)
  const from = tabs.findIndex(tab => tab.dataset.tabValue === selected.value)
  const to = tabs.findIndex(tab => tab.dataset.tabValue === value)
  if (from < 0 || to < 0 || from === to) return
  return to < from ? 'prev' : 'next'
}

const styles = tabStyles.raw()

const handleUpdate = (value: string | null) => {
  if (value === null) return

  const direction = directionTo(value)
  if (props.modelValue === undefined) internalValue.value = value
  emit('update:modelValue', value)
  emit('change', direction ? { value, direction } : { value })
}
</script>

<template>
  <Tabs
    v-bind="$attrs"
    :value="selected"
    :class="withCss(undefined, props.css?.root)"
    :orientation="orientation"
    :loop="loop"
    @update:value="handleUpdate"
  >
    <TabsList
      ref="list"
      :aria-label="ariaLabel"
      :aria-labelledby="ariaLabelledby"
      :class="withCss(styles.list, props.css?.list)"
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
