import type { Reference } from './types'

export const alert = [
  {
    name: 'AlertRoot',
    description: 'Renders when there are messages or a visible custom icon.',
    props: {
      variant: ['\'danger\' | \'success\' | \'info\' | \'warning\'', 'info', 'Sets the color, icon and fallback role.'],
      spacing: ['\'md\' | \'lg\'', 'lg', 'Space around the messages.'],
      iconSize: ['\'md\' | \'lg\' | \'xl\'', 'xl', 'Built-in icon size.'],
      textSize: ['\'md\' | \'lg\'', 'lg', 'Message type scale.'],
      borderRadius: ['\'md\' | \'lg\' | \'xl\'', 'md', 'Corner radius. The border stays one pixel wide.'],
      messages: ['AlertMessage[]', '[]', 'Each message has a string description and an optional string or null title. Both render as trusted HTML.'],
      dismissLabel: ['string', 'Dismiss alert', 'Plain accessible name of the close button.'],
      dismissible: ['boolean', 'false', 'Show the dismiss button.'],
      hideIcon: ['boolean', 'false', 'Remove the icon and its gap.'],
      role: ['\'alert\' | \'status\'', '—', 'Defaults to alert for danger and warning, status otherwise.'],
      css: ['AlertCss', '—', 'Override individual parts.'],
    },
    events: {
      dismiss: 'No payload. Hide the alert in the parent.',
    },
    slots: {
      title: '{ message, index } · Replaces the title of each message.',
      description: '{ message, index } · Replaces the description of each message.',
      icon: 'Replaces the variant icon unless hideIcon is set.',
    },
    css: ['root', 'icon', 'content', 'message', 'title', 'description', 'close'],
  },
] satisfies Reference
