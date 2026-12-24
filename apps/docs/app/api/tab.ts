import type { Reference } from './types'

export const tab: Reference = [
  {
    name: 'TabRoot',
    description: 'Set aria-label or aria-labelledby on the tab list. The class attribute and css.root style the outer element. Use css.list for the tablist.',
    props: {
      ariaLabel: ['string', '—', 'Accessible name for the tab list.'],
      ariaLabelledby: ['string', '—', 'IDs of elements that name the tab list.'],
      modelValue: ['string', '—', 'Controlled selection. The parent must accept updates to change it.'],
      defaultValue: ['string', '—', 'Initial selection when modelValue is absent. Omit both to start with no selection.'],
      orientation: ['\'horizontal\' | \'vertical\'', 'horizontal', 'Direction for keyboard navigation.'],
      loop: ['boolean', 'true', 'Wrap keyboard focus at the ends.'],
      items: ['TabItemData[]', '[]', 'Each item has a value and label, plus optional disabled and icon fields.'],
      css: ['TabRootCss', '—', 'Style the outer element and tablist.'],
    },
    events: {
      'update:modelValue': 'string · Selected value.',
      'change': 'TabChangePayload · { value: string, direction?: \'prev\' | \'next\' } on selection requests. Direction follows rendered order and is omitted when either position is unknown.',
    },
    slots: {
      default: 'Additional TabItem triggers after the items array.',
    },
    css: ['root', 'list'],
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
