import type { Reference } from './types'

export const switchRoot = [
  {
    name: 'SwitchRoot',
    description: 'A two-state control. Space toggles it. Enter submits the surrounding form without toggling.',
    props: {
      modelValue: ['boolean | null', 'false', 'Bind with v-model. Null displays as off.'],
      id: ['string', '—', 'ID on the switch control.'],
      name: ['string', '—', 'Form key for the value "on" when checked and enabled.'],
      label: ['string | null', '—', 'Visible label as trusted HTML.'],
      disabled: ['boolean', 'false', 'Prevent changes.'],
      required: ['boolean', 'false', 'Require selection for form submission.'],
      size: ['\'sm\' | \'md\' | \'lg\'', 'md', 'Track, thumb and label size.'],
      class: ['unknown', '—', 'Additional wrapper classes.'],
      css: ['SwitchCss', '—', 'Override individual parts. Both track and thumb expose data-checked.'],
    },
    events: {
      'update:modelValue': 'boolean | null · User interaction emits a boolean.',
    },
    slots: { label: 'Replaces the visible label.' },
    css: ['root', 'track', 'thumb', 'label'],
  },
] satisfies Reference
