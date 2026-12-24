<script setup lang="ts">
import { inject, computed } from 'vue'
import { css as pandaCss } from 'styled-system/css'
import { ListRoot } from '../List'
import type { ListItemProps } from '../List/ListItem.vue'
import { PricingCardDataKey, type PricingCardData, type PricingCardBodyCss } from './types'

export interface PricingCardBodyProps {
  features?: string[]
  css?: PricingCardBodyCss
}

const props = withDefaults(defineProps<PricingCardBodyProps>(), {
  features: undefined,
})

const data = inject(
  PricingCardDataKey,
  () => computed<PricingCardData>(() => ({})),
  true,
)

const featureCss = computed(() => ({
  root: props.css?.feature,
  marker: props.css?.featureIcon,
}))

const items = computed<ListItemProps[]>(() => {
  const features = props.features ?? data.value.features
  const css = featureCss.value
  return features?.map(content => ({ content, css })) ?? []
})

const listCss = computed(() => ({
  root: pandaCss.raw(
    { paddingBlock: 'lg', paddingInline: 'lg' },
    props.css?.root,
  ),
}))
</script>

<template>
  <slot>
    <ListRoot
      v-if="items.length > 0"
      :state="data.featuresState ?? 'success'"
      :size="data.featuresSize ?? 'md'"
      :items="items"
      :css="listCss"
    />
  </slot>
</template>
