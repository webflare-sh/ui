import type { Reference } from './types'

export const dialog = [{
  name: 'DialogRoot',
  description: 'Renders a modal through a portal. Target content to style the panel. There is no root CSS key.',
  props: {
    open: ['boolean', 'false', 'Control visibility with v-model:open.'],
    title: ['string', '—', 'Accessible title rendered as text.'],
    description: ['string', '—', 'Text explaining the task.'],
    closeLabel: ['string', 'Close', 'Accessible name of the close button.'],
    css: ['DialogCss', '—', 'Per-part style overrides.'],
  },
  events: { 'update:open': 'boolean · Emitted when visibility changes, including dismissal.' },
  slots: {
    'default': 'Body content and actions.',
    'header': 'Replaces the entire header, including the close button.',
    'title': 'Replaces the title element. Include a Reka DialogTitle.',
    'description': 'Replaces the description element. Include a Reka DialogDescription.',
    'close-icon': 'Replaces the icon inside the close button.',
  },
  css: ['overlay', 'content', 'header', 'titleWrap', 'title', 'description', 'close', 'body'],
}] satisfies Reference
