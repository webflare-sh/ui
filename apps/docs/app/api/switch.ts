import type { Reference } from './types'

export const switchRoot = [
  {
    name: 'SwitchRoot',
    description: 'A standalone two-state control.',
    props: {
      modelValue: ['boolean | null', 'false', 'Bind with v-model. Null displays as off.'],
      id: ['string', '—', 'ID on the switch control.'],
      name: ['string', '—', 'Form submission key.'],
      label: ['string | null', '—', 'Visible text next to the switch.'],
      disabled: ['boolean', 'false', 'Prevent changes.'],
      required: ['boolean', 'false', 'Require selection for form submission.'],
      size: ['\'sm\' | \'md\' | \'lg\'', 'md', 'Track, thumb and label size.'],
      class: ['unknown', '—', 'Additional wrapper classes.'],
      css: ['SwitchCss', '—', 'Override individual parts.'],
    },
    events: {
      'update:modelValue': 'boolean | null · User interaction emits a boolean.',
    },
    css: ['root', 'track', 'thumb', 'label'],
  },
] satisfies Reference
