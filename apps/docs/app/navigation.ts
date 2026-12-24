export const repository = 'https://github.com/webflare-sh/ui'

export const families = [
  { title: 'Accordion', path: '/components/accordion', description: 'Organize content in expandable sections.' },
  { title: 'Alert', path: '/components/alert', description: 'Announce updates, warnings and errors.' },
  { title: 'Badge', path: '/components/badge', description: 'Highlight a status or category beside other content.' },
  { title: 'Button', path: '/components/button', description: 'Trigger an action, submit a form or follow a link.' },
  { title: 'Card', path: '/components/card', description: 'Group related details and actions in a panel.' },
  { title: 'Carousel', path: '/components/carousel', description: 'Browse slides with buttons, swipe gestures and keyboard controls.' },
  { title: 'Dialog', path: '/components/dialog', description: 'Focus attention on a task in a modal panel.' },
  { title: 'Field', path: '/components/field', description: 'Collect input with labels, hints and validation feedback.' },
  { title: 'Flyout', path: '/components/flyout', description: 'Reveal a contextual panel on hover or click.' },
  { title: 'Form', path: '/components/form', description: 'Combine a message, extra fields and a submit action.' },
  { title: 'Hero', path: '/components/hero', description: 'Introduce a page or section with a headline and actions.' },
  { title: 'List', path: '/components/list', description: 'Present related items with status markers.' },
  { title: 'Loader', path: '/components/loader', description: 'Indicate activity while a task runs.' },
  { title: 'Pricing Card', path: '/components/pricing-card', description: 'Compare plan features, prices and billing periods.' },
  { title: 'Progress', path: '/components/progress', description: 'Show how much of a task is complete.' },
  { title: 'Switch', path: '/components/switch', description: 'Turn an independent setting on or off.' },
  { title: 'Tab', path: '/components/tab', description: 'Select one of several related views.' },
]

export const groups = [
  { title: 'Getting Started', pages: [
    { title: 'Introduction', path: '/docs/introduction', description: 'Get to know the Vue components, design tokens and Nuxt module in @webflare/ui.' },
    { title: 'Installation', path: '/docs/installation', description: 'Set up Webflare UI and Panda CSS 2.8 in a Nuxt 4 or Vue 3 project.' },
  ] },
  { title: 'Foundations', pages: [
    { title: 'Theming', path: '/docs/theming', description: 'Use semantic colors, customize component parts and control light and dark mode.' },
    { title: 'Design tokens', path: '/docs/tokens', description: 'Explore the values in the published design preset. Switch themes to see each sample update.' },
  ] },
  { title: 'Components', pages: [
    { title: 'Overview', path: '/components', description: `Explore ${families.length} component families. Try live examples and inspect each API.` },
    ...families,
  ] },
]

export const pages = groups.flatMap(group => group.pages.map(page => ({ ...page, group: group.title })))
export type Page = typeof pages[number]
export type Sections = Record<string, string>
