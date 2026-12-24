import type { Reference } from './types'

export const badge = [
  {
    name: 'BadgeRoot',
    description: 'A compact inline label.',
    props: {
      label: ['string', '—', 'Plain text. Required even with a label slot.', true],
      color: ['\'default\' | \'primary\' | \'success\' | \'info\' | \'danger\' | null', 'default', 'Marker color. Null uses the default palette.'],
      size: ['\'sm\' | \'md\' | \'lg\'', 'md', 'Label size and padding.'],
      css: ['BadgeCss', '—', 'Override the root styles.'],
    },
    slots: {
      icon: 'Leading content.',
      label: 'Replaces the label text.',
    },
    css: ['root'],
  },
] satisfies Reference
