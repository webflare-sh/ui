import type { Reference } from './types'

export const button = [{
  name: 'Button',
  description: 'Standalone control. A nonempty href renders a native link without router navigation.',
  props: {
    label: ['string | null', 'null', 'Trusted HTML. The title attribute uses the plain text.'],
    icon: ['string | null', 'null', 'Icon name without the icon- prefix.'],
    href: ['string | null', 'null', 'A nonempty URL switches the element to an anchor.'],
    type: ['\'button\' | \'submit\' | \'reset\' | null', 'null', 'Falls back to button. Ignored for links.'],
    color: ['\'secondary\' | \'primary\' | \'transparent\'', 'secondary', 'Visual emphasis.'],
    size: ['\'sm\' | \'md\' | \'lg\'', 'md', 'Padding, icon and label size.'],
    fullWidth: ['boolean', 'false', 'Fill the available width.'],
    order: ['\'regular\' | \'inverse\'', 'regular', 'Use inverse for a trailing icon.'],
    external: ['boolean', 'false', 'Open links in a new tab with noopener noreferrer.'],
    disabled: ['boolean', 'false', 'Disable a button or remove the link destination.'],
    css: ['ButtonCss', '—', 'Override the element styles.'],
  },
  slots: { default: 'Replaces the label and keeps the optional icon. Omit label for slot-only content.' },
  events: { click: 'Forwarded listener. Receives the native MouseEvent and SDK action details ({ source }). Returning a Promise blocks further presses until it settles.' },
  css: ['root'],
}] satisfies Reference
