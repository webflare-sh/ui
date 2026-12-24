import type { Reference } from './types'

export const progress = [
  {
    name: 'ProgressRoot',
    description: 'Read-only progressbar. UI SDK clamps the fill to the range and calculates its width inline. The displayed percentage rounds to a whole number.',
    props: {
      modelValue: ['number | null', 'null', 'Current amount. Null animates an indeterminate bar.'],
      max: ['number', '100', 'Positive upper bound.'],
      size: ['\'sm\' | \'md\' | \'lg\'', 'md', 'Track thickness and value size.'],
      color: ['\'primary\' | \'success\' | \'danger\' | \'info\'', 'primary', 'Indicator color.'],
      showValue: ['boolean', 'false', 'Show the value area above the track.'],
      getValueLabel: ['(value: number | null | undefined, max: number) => string | undefined', '—', 'Accessible name (aria-label). Defaults to the rounded percentage or Progress when indeterminate.'],
      getValueText: ['(value: number | null | undefined, max: number) => string | undefined', '—', 'Accessible value text (aria-valuetext). Defaults to the formatted percentage for numeric values.'],
      class: ['unknown', '—', 'Additional classes on the wrapper.'],
      css: ['ProgressCss', '—', 'Override individual parts.'],
    },
    slots: {
      default: '{ modelValue, max, percentage } · Inside the track after the indicator.',
      value: '{ modelValue, max, percentage } · Replaces the displayed percentage when showValue is true.',
    },
    css: ['root', 'track', 'indicator', 'value'],
  },
] satisfies Reference
