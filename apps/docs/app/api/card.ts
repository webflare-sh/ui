import type { Reference } from './types'

export const card: Reference = [
  {
    name: 'CardRoot',
    description: 'Shares styles with the header and body.',
    props: {
      as: ['\'div\' | \'li\'', 'div', 'Use li inside a list.'],
      colorStrategy: ['\'default\' | \'image\'', 'default', 'Use image to paint the border as a background layer.'],
      color: ['\'default\' | \'primary\' | \'danger\' | \'success\' | \'warning\' | \'info\' | \'none\' | \'lucid-deep\'', 'default', 'Surface treatment.'],
      borderSize: ['number', '1', 'Rounded to whole pixels from 0 to 8. Falls back to 1 outside that range.'],
      borderRadius: ['\'sm\' | \'md\' | \'lg\' | \'xl\'', 'md', 'Corner scale.'],
      header: ['CardHeaderProps', '—', 'Pass title, subtitle and css to the built-in header.'],
      css: ['CardRootCss', '—', 'Override the root styles.'],
    },
    slots: {
      before: 'Before the header.',
      header: 'Replaces the header shortcut.',
      default: 'Main content, typically CardBody.',
      footer: 'After the main content.',
      after: 'After the footer.',
    },
    css: ['root'],
  },
  {
    name: 'CardHeader',
    description: 'A header with optional leading content.',
    props: {
      title: ['string | null', '—', 'Title as trusted HTML.'],
      subtitle: ['string | null', '—', 'Supporting line as trusted HTML.'],
      css: ['CardHeaderCss', '—', 'Override individual parts.'],
    },
    slots: {
      icon: 'Before the header body.',
      default: 'Replaces the body, including title and subtitle.',
      title: 'Replaces the title element.',
      subtitle: 'Replaces the subtitle element.',
    },
    css: ['root', 'body', 'title', 'subtitle'],
  },
  {
    name: 'CardBody',
    description: 'Padded content area.',
    props: {
      css: ['CardBodyCss', '—', 'Override the root styles.'],
    },
    slots: {
      default: 'Main card content.',
    },
    css: ['root'],
  },
]
