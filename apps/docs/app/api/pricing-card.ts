import type { Reference } from './types'

export const pricingCard: Reference = [
  {
    name: 'PricingCardRoot',
    description: 'Provides plan data and styles to its children. Add the parts you want to display.',
    props: {
      title: ['string', '—', 'Trusted HTML. Plan name.'],
      titleTag: ['string', 'div', 'Title element.'],
      subtitle: ['string', '—', 'Trusted HTML. Supporting text.'],
      price: ['string', '—', 'Trusted HTML. Formatted price.'],
      features: ['string[]', '[]', 'Feature descriptions as trusted HTML.'],
      featuresState: ['\'default\' | \'primary\' | \'success\' | \'danger\' | \'info\'', 'success', 'ListState for feature markers.'],
      featuresSize: ['\'sm\' | \'md\' | \'lg\'', 'md', 'ListSize for feature rows.'],
      highlight: ['boolean', 'false', 'Emphasize the border and outline.'],
      css: ['PricingCardRootCss', '—', 'Override the root styles.'],
    },
    slots: {
      before: 'Before the plan content.',
      default: 'Plan parts in display order.',
      after: 'After the plan content.',
    },
    css: ['root'],
  },
  {
    name: 'PricingCardHeader',
    description: 'Displays the plan identity.',
    props: {
      title: ['string', 'context', 'Trusted HTML. Override the plan name.'],
      titleTag: ['string', 'context', 'Override the title element. Falls back to div.'],
      subtitle: ['string', 'context', 'Trusted HTML. Override the supporting text.'],
      css: ['PricingCardHeaderCss', '—', 'Override individual parts.'],
    },
    slots: {
      before: 'Before the title group.',
      default: 'Replaces the title group.',
      title: 'Replaces the title element.',
      subtitle: 'Replaces the subtitle paragraph.',
      after: 'After the title group, for example PricingCardPricing.',
    },
    css: ['root', 'headerPackage', 'title', 'subtitle'],
  },
  {
    name: 'PricingCardPricing',
    description: 'Displays a price and optional billing period.',
    props: {
      price: ['string', 'context', 'Trusted HTML. Override the formatted price.'],
      css: ['PricingCardPricingCss', '—', 'Override individual parts.'],
    },
    slots: {
      'default': 'Replaces both price and add-on.',
      'price': 'Replaces the price text and wrapper.',
      'pricing-addon': 'Content after the price.',
    },
    css: ['root', 'price'],
  },
  {
    name: 'PricingCardBody',
    description: 'Renders a List when features are available.',
    props: {
      features: ['string[]', 'context', 'Trusted HTML. Override the plan features. An empty array hides the list.'],
      css: ['PricingCardBodyCss', '—', 'Override individual parts.'],
    },
    slots: {
      default: 'Replaces the entire list. The root CSS key applies only to the built-in list.',
    },
    css: ['root', 'feature', 'featureIcon'],
  },
  {
    name: 'PricingCardBadge',
    description: 'Places a label on the top edge of the card.',
    props: {
      label: ['string', 'Featured', 'Trusted HTML. Badge text.'],
      css: ['PricingCardBadgeCss', '—', 'Override the root styles.'],
    },
    slots: {
      default: 'Replaces the label.',
    },
    css: ['root'],
  },
]
