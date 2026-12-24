export const repository = 'https://github.com/webflare-sh/ui'

export const families = [
  { title: 'Button', path: '/components/button', description: 'Trigger an action, submit a form or follow a link.' },
  { title: 'Dialog', path: '/components/dialog', description: 'Focus attention on a task in a modal panel.' },
  { title: 'Field', path: '/components/field', description: 'Collect input with labels, hints and validation feedback.' },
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
    { title: 'Overview', path: '/components', description: 'Choose a component to try its examples and inspect its API.' },
    ...families,
  ] },
]

export const pages = groups.flatMap(group => group.pages.map(page => ({ ...page, group: group.title })))
export type Page = typeof pages[number]
export type Sections = Record<string, string>
