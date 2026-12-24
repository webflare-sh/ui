import type { Reference } from './types'

export const dialog = [{
  name: 'DialogRoot',
  description: 'Renders a modal in the browser’s top layer. Style the panel with content and the backdrop with overlay.',
  props: {
    ariaLabel: ['string', '—', 'Accessible name for the dialog panel.'],
    ariaLabelledby: ['string', '—', 'IDs of elements that name the dialog panel.'],
    open: ['boolean', 'false', 'Control visibility with v-model:open.'],
    title: ['string', '—', 'Accessible title rendered as text.'],
    description: ['string', '—', 'Text explaining the task.'],
    closeLabel: ['string', 'Close', 'Accessible name of the close button.'],
    css: ['DialogCss', '—', 'Per-part style overrides.'],
  },
  events: { 'update:open': 'boolean · Emitted when visibility changes, including dismissal.' },
  slots: {
    'default': 'Body content and actions.',
    'header': 'Provide a DialogTitle or explicit accessible name and a visible close button.',
    'title': 'Content inside the built-in title element. Overrides the title prop.',
    'description': 'Content inside the built-in description element. Overrides the description prop.',
    'close-icon': 'Replaces the icon inside the close button.',
  },
  css: ['overlay', 'content', 'header', 'titleWrap', 'title', 'description', 'close', 'body'],
}] satisfies Reference
