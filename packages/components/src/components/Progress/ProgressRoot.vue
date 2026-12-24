<script setup lang="ts">
/**
 * @component ProgressRoot
 * @description Progress bar built on UI SDK Progress.
 * A `null` value renders the indeterminate animation.
 */
import { computed } from 'vue'
import { Progress, ProgressIndicator, ProgressTrack, ProgressValue } from '@ui-sdk/vue/progress'
import { progressStyles } from './styles'
import { withCss } from '../../internal/css'
import type { ProgressColor, ProgressCss, ProgressSize } from './types'

const props = withDefaults(defineProps<{
  modelValue?: number | null
  max?: number
  size?: ProgressSize
  color?: ProgressColor
  showValue?: boolean
  getValueLabel?: (value: number | null | undefined, max: number) => string | undefined
  getValueText?: (value: number | null | undefined, max: number) => string | undefined
  css?: ProgressCss
  class?: unknown
}>(), {
  modelValue: null as number | null,
  max: 100,
  size: 'md',
  color: 'primary',
  showValue: false,
})

const maximum = computed(() => Number.isFinite(props.max) && props.max > 0 ? props.max : 100)
const value = computed(() => {
  if (props.modelValue == null) return null
  return Number.isNaN(props.modelValue) ? 0 : Math.min(maximum.value, Math.max(0, props.modelValue))
})
const percentage = computed(() => Math.round((value.value ?? 0) / maximum.value * 100))
const displayValue = computed(() => value.value === null ? undefined : `${percentage.value}%`)
const label = computed(() => props.getValueLabel?.(value.value, maximum.value) || displayValue.value || 'Progress')

const styles = computed(() => progressStyles.raw({ size: props.size, color: props.color }))
</script>

<template>
  <Progress
    :value="value"
    :max="maximum"
    :aria-label="label"
    :aria-valuetext="getValueText?.(value, maximum)"
    :class="[withCss(styles.root, props.css?.root), props.class]"
  >
    <ProgressValue
      v-if="showValue"
      :class="withCss(styles.value, props.css?.value)"
    >
      <slot
        name="value"
        :model-value="modelValue"
        :max="max"
        :percentage="percentage"
      >
        {{ displayValue }}
      </slot>
    </ProgressValue>
    <ProgressTrack :class="withCss(styles.track, props.css?.track)">
      <ProgressIndicator :class="withCss(styles.indicator, props.css?.indicator)" />
      <slot
        :model-value="modelValue"
        :max="max"
        :percentage="percentage"
      />
    </ProgressTrack>
  </Progress>
</template>
