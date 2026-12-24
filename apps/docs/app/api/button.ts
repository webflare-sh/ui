import type { Reference } from './types'

export const button = [{
  name: 'Button',
  description: 'Standalone control. The label and icon props supply all content.',
  props: {
    label: ['string | null', 'null', 'Trusted HTML. The title attribute uses the plain text.'],
    icon: ['string | null', 'null', 'Icon name without the icon- prefix.'],
    to: ['string | null', 'null', 'A nonempty URL switches the element to an anchor.'],
    type: ['\'button\' | \'submit\' | \'reset\' | null', 'null', 'Falls back to button. Ignored for links.'],
    color: ['\'secondary\' | \'primary\' | \'transparent\'', 'secondary', 'Visual emphasis.'],
    size: ['\'sm\' | \'md\' | \'lg\'', 'md', 'Padding, icon and label size.'],
    fullWidth: ['boolean', 'false', 'Fill the available width.'],
    order: ['\'regular\' | \'inverse\'', 'regular', 'Use inverse for a trailing icon.'],
    external: ['boolean', 'false', 'Open links in a new tab with noopener noreferrer.'],
    disabled: ['boolean', 'false', 'Disable a button or remove the link destination.'],
    css: ['ButtonCss', '—', 'Override the element styles.'],
  },
  events: { click: 'Receives the native MouseEvent and SDK action details ({ source }). Returning a Promise blocks further presses until it settles.' },
  css: ['root'],
}] satisfies Reference
