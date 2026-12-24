import type { Reference } from './types'

export const list: Reference = [
  {
    name: 'ListRoot',
    description: 'Renders an unordered list and provides size and state to its items.',
    props: {
      items: ['ListItemProps[]', '—', 'One object per row, with the props below.'],
      size: ['\'sm\' | \'md\' | \'lg\'', 'md', 'Default item size and list spacing.'],
      state: ['\'default\' | \'primary\' | \'success\' | \'danger\' | \'info\'', 'default', 'Default marker treatment.'],
      icon: ['string | boolean', 'true', 'Default icon for data-driven rows only.'],
      css: ['ListRootCss', '—', 'Override the root styles.'],
    },
    slots: {
      default: 'Explicit list items replace the items array.',
    },
    css: ['root'],
  },
  {
    name: 'ListItem',
    description: 'Renders one list entry.',
    props: {
      content: ['string', '—', 'Trusted HTML for the row.'],
      size: ['\'sm\' | \'md\' | \'lg\'', 'context', 'Inherits from ListRoot, falling back to md.'],
      state: ['\'default\' | \'primary\' | \'success\' | \'danger\' | \'info\'', 'context', 'Inherits from ListRoot, falling back to default.'],
      icon: ['string | boolean', 'false', 'Use an icon name, true for the state icon or false for an empty marker.'],
      css: ['ListItemCss', '—', 'Override individual parts.'],
    },
    slots: {
      default: 'Replaces the content prop.',
      marker: 'Replaces the marker and its icon.',
    },
    css: ['root', 'marker'],
  },
]
