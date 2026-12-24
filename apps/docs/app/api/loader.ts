import type { Reference } from './types'

export const loader = [
  {
    name: 'Loader',
    description: 'Animated activity indicator with role="status".',
    props: {
      size: ['number', '40', 'Diameter in pixels, snapped to the nearest supported size.'],
      label: ['string', 'Loading', 'Plain accessible name of the status.'],
      css: ['LoaderCss', '—', 'Override the root styles.'],
    },
    css: ['root'],
  },
] satisfies Reference
