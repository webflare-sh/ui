import type { Reference } from './types'

export const hero = [
  {
    name: 'HeroLead',
    description: 'Groups a heading, introduction and actions.',
    props: {
      headline: ['string', '—', 'Heading as trusted HTML.'],
      headlineTag: ['string', 'h1', 'Element used for the built-in headline.'],
      description: ['string', '—', 'Supporting copy as trusted HTML.'],
      alignItems: ['\'start\' | \'center\' | \'end\'', 'start', 'Align the children and their text.'],
      alignSelf: ['\'start\' | \'center\' | \'end\'', 'start', 'Align the group inside its parent layout.'],
      size: ['\'sm\' | \'md\' | \'lg\'', 'md', 'Responsive type scale.'],
      gap: ['\'sm\' | \'md\' | \'lg\' | \'xl\'', 'md', 'Space between children.'],
      css: ['HeroLeadCss', '—', 'Override individual parts.'],
    },
    slots: {
      prepend: 'Before the headline.',
      headline: 'Replaces the whole heading element.',
      description: 'Replaces the description element.',
      actions: 'Primary and secondary actions.',
      append: 'After the actions.',
    },
    css: ['root', 'headline', 'description'],
  },
] satisfies Reference
