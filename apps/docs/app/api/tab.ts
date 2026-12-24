import type { Reference } from './types'

export const tab: Reference = [
  {
    name: 'TabRoot',
    description: 'Set aria-label or aria-labelledby on the tab list. The class attribute stays on the outer element and css.root styles the list.',
    props: {
      ariaLabel: ['string', '—', 'Accessible name for the tab list.'],
      ariaLabelledby: ['string', '—', 'IDs of elements that name the tab list.'],
      modelValue: ['string', '—', 'Selected value bound with v-model.'],
      defaultValue: ['string', '—', 'Initial selection when modelValue is absent. Omit both to start with no selection.'],
      orientation: ['\'horizontal\' | \'vertical\'', 'horizontal', 'Direction for keyboard navigation.'],
      loop: ['boolean', 'true', 'Wrap keyboard focus at the ends.'],
      items: ['TabItemData[]', '[]', 'Each item has a value and label, plus optional disabled and icon fields.'],
      css: ['TabRootCss', '—', 'Override the root styles.'],
    },
    events: {
      'update:modelValue': 'string · Selected value.',
      'change': 'TabChangePayload · { value: string, direction: \'prev\' | \'next\' } on trigger selection.',
    },
    slots: {
      default: 'Additional TabItem triggers after the items array.',
    },
    css: ['root'],
  },
  {
    name: 'TabItem',
    description: 'A single selection trigger.',
    props: {
      value: ['string', '—', 'Unique selection key.', true],
      label: ['string', '—', 'Trusted HTML for the trigger.', true],
      disabled: ['boolean', 'false', 'Prevents selection. Arrow keys can still focus this trigger.'],
      icon: ['string', '—', 'Bundled icon name without the icon- prefix.'],
      css: ['TabItemCss', '—', 'Override individual parts.'],
    },
    slots: {
      default: 'Replaces the label.',
      icon: 'Replaces the leading icon.',
    },
    css: ['root', 'icon'],
  },
]
