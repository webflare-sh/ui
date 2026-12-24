import type { Reference } from './types'

export const accordion = [
  {
    name: 'AccordionRoot',
    description: 'Each item needs a unique string id, a title and content. Both text fields accept trusted HTML. An optional icon names a bundled icon.',
    props: {
      items: ['AccordionItem[]', '—', 'Sections in display order.', true],
      type: ['\'single\' | \'multiple\'', 'multiple', 'In multiple mode each section toggles independently. In single mode an open section stays open until another opens.'],
      orientation: ['\'vertical\' | \'horizontal\'', 'vertical', 'Sets the layout and which arrow keys move focus between triggers.'],
      size: ['\'md\' | \'lg\'', 'md', 'Trigger size and panel spacing.'],
      css: ['AccordionCss', '—', 'Override individual parts.'],
    },
    slots: {
      icon: '{ item } · Replaces the leading icon.',
      title: '{ item } · Replaces the trigger title.',
      content: '{ item } · Replaces the HTML inside each panel.',
    },
    css: ['root', 'item', 'trigger', 'icon', 'title', 'indicator', 'content'],
  },
] satisfies Reference
