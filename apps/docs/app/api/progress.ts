import type { Reference } from './types'

export const progress = [
  {
    name: 'ProgressRoot',
    description: 'Controlled display. There is no update:modelValue event. The indicator percentage rounds to a whole number between 0 and 100.',
    props: {
      modelValue: ['number | null', 'null', 'Current amount. Null animates an indeterminate bar.'],
      max: ['number', '100', 'Positive upper bound.'],
      size: ['\'sm\' | \'md\' | \'lg\'', 'md', 'Track thickness and value size.'],
      color: ['\'primary\' | \'success\' | \'danger\' | \'info\'', 'primary', 'Indicator color.'],
      showValue: ['boolean', 'false', 'Show the value area above the track.'],
      getValueLabel: ['(value: number | null | undefined, max: number) => string | undefined', '—', 'Accessible name. Reka defaults to a percentage for numeric values.'],
      getValueText: ['(value: number | null | undefined, max: number) => string | undefined', '—', 'Accessible value text, such as a file count.'],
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
