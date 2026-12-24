import type { Reference } from './types'

export const accordion = [
  {
    name: 'AccordionRoot',
    description: 'Each item needs a unique string id, a title and content. Both text fields accept trusted HTML. An optional icon names a bundled icon.',
    props: {
      items: ['AccordionItem[]', '—', 'Sections in display order.', true],
      type: ['\'single\' | \'multiple\'', 'multiple', 'How many sections can stay open.'],
      orientation: ['\'vertical\' | \'horizontal\'', 'vertical', 'Layout and arrow key direction.'],
      size: ['\'md\' | \'lg\'', 'md', 'Trigger size and panel spacing.'],
      css: ['AccordionCss', '—', 'Override individual parts.'],
    },
    slots: {
      icon: '{ item } · Replaces the leading icon.',
      content: '{ item } · Replaces the HTML inside each panel.',
    },
    css: ['root', 'item', 'trigger', 'icon', 'title', 'indicator', 'content'],
  },
] satisfies Reference
