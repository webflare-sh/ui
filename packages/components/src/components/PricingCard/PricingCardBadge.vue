<script setup lang="ts">
import { inject, computed } from 'vue'
import { pricingCardStyles } from './styles'
import { withCss } from '../../internal/css'
import { PricingCardStylesKey, type PricingCardBadgeCss } from './types'

export interface PricingCardBadgeProps {
  label?: string
  css?: PricingCardBadgeCss
}

const props = withDefaults(defineProps<PricingCardBadgeProps>(), {
  label: 'Featured',
})

const styles = inject(
  PricingCardStylesKey,
  () => computed(() => pricingCardStyles.raw()),
  true,
)
</script>

<template>
  <div :class="withCss(styles.badge, props.css?.root)">
    <slot>
      <span
        v-if="props.label"
        v-html="props.label"
      />
    </slot>
  </div>
</template>
