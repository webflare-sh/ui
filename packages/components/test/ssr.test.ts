// @vitest-environment node
import { Window } from 'happy-dom'
import { describe, it, expect } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import SsrAll from './ssr-all.vue'
import { controls, CustomInput } from './fieldCases'
import Field from '../src/components/Field'
import FlyoutRoot from '../src/components/Flyout/FlyoutRoot.vue'
import AccordionRoot from '../src/components/Accordion/AccordionRoot.vue'
import Button from '../src/components/Button/Button.vue'
import CardBody from '../src/components/Card/CardBody.vue'
import CardHeader from '../src/components/Card/CardHeader.vue'
import CardRoot from '../src/components/Card/CardRoot.vue'
import DialogRoot from '../src/components/Dialog/DialogRoot.vue'
import FieldInput from '../src/components/Field/FieldInput.vue'
import FieldSelect from '../src/components/Field/FieldSelect.vue'
import FormPrompt from '../src/components/Form/FormPrompt.vue'
import Loader from '../src/components/Loader/Loader.vue'
import TabRoot from '../src/components/Tab/TabRoot.vue'

// Parse the output separately so the SDK renders without a browser or portal target.
const { document } = new Window()

function styleAttributeValues(html: string): string[] {
  return [...html.matchAll(/\sstyle=(["'])(.*?)\1/g)].map(match => match[2] ?? '')
}

const hiddenControl = [
  'input[type="checkbox"][data-slot="checkbox-input"]',
  'input[type="checkbox"][data-slot="switch-input"]',
  'input[type="radio"][data-slot="radio-input"]',
  'textarea[data-slot="select-form-input"]',
].join(', ')
const hiddenStyle = 'position:absolute;inset:0;width:1px;height:1px;margin:0;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none;'

describe('SSR', () => {
  it('renders public components without library-owned inline styles', async () => {
    const html = await renderToString(createSSRApp(SsrAll))

    expect(html).toContain('Publish')
    expect(html).toContain('Title')
    expect(html).toContain('Body')
    expect(html).toContain('type="password"')
    expect(html).toContain('maxlength="64"')
    expect(html).not.toContain('--card-border-size')
    expect(html).not.toContain('--loader-size')
    const container = document.createElement('div')
    container.innerHTML = html
    const layout = [
      ['div[data-slot="progress"][role="progressbar"][data-progressing]', '--progress-value:50%;', 1],
      ['div[data-slot="progress-track"] > div[data-slot="progress-indicator"][data-progressing]', 'inset-inline-start:0;width:50%;', 1],
      ['div[data-slot="carousel-viewport"]', 'position:relative;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;', 1],
      ['div[data-slot="carousel-content"]', 'display:var(--carousel-display,flex);', 1],
      ['div[data-slot="carousel-item"][role="group"]', 'flex-shrink:0;scroll-snap-align:start;scroll-snap-stop:always;', 2],
    ] as const
    for (const [selector, style, count] of layout) {
      const parts = container.querySelectorAll(selector)
      expect(parts, selector).toHaveLength(count)
      for (const part of parts) {
        expect(part.getAttribute('style'), selector).toBe(style)
      }
    }
    for (const element of container.querySelectorAll('[style]')) {
      if (layout.some(([selector]) => element.matches(selector))) continue
      expect(element.matches(hiddenControl), element.outerHTML).toBe(true)
      expect(element.getAttribute('aria-hidden')).toBe('true')
      expect(element.getAttribute('tabindex')).toBe('-1')
      expect(element.getAttribute('style')).toBe(hiddenStyle)
    }
  })

  it('renders named progress bars and a linked carousel before measurement', async () => {
    const container = document.createElement('div')
    container.innerHTML = await renderToString(createSSRApp(SsrAll))

    const bar = container.querySelector('[role="progressbar"][aria-valuenow="50"]')!
    expect(bar.getAttribute('aria-label')).toBe('50%')
    expect(bar.hasAttribute('aria-labelledby')).toBe(false)
    expect(bar.querySelector('[data-slot="progress-value"]')?.textContent).toBe('50%')
    const unknown = container.querySelector('[role="progressbar"][data-indeterminate]')!
    expect(unknown.hasAttribute('aria-valuenow')).toBe(false)
    expect(unknown.getAttribute('aria-label')).toBe('Progress')

    const carousel = container.querySelector('[role="region"][aria-label="Highlights"]')!
    const content = carousel.querySelector('[data-slot="carousel-viewport"] > [data-slot="carousel-content"]')!
    expect(content.querySelectorAll('[aria-roledescription="slide"]')).toHaveLength(2)
    expect(content.id).toBeTruthy()
    for (const part of ['previous', 'next', 'play-toggle']) {
      expect(carousel.querySelector(`button[data-slot="carousel-${part}"]`)?.getAttribute('aria-controls')).toBe(content.id)
    }
    expect(carousel.querySelector('[role="tablist"] [aria-selected="true"]')?.getAttribute('aria-label')).toBe('Page 1')
  })

  it('omits closed overlays and links the initially open Dialog to its title', async () => {
    const closed = await renderToString(h(DialogRoot, { title: 'Closed' }))
    expect(closed).not.toContain('dialog-content')
    expect(closed).not.toContain('dialog-backdrop')
    expect(closed).not.toContain('Closed')

    const container = document.createElement('div')
    container.innerHTML = await renderToString(createSSRApp(SsrAll))
    const trigger = container.querySelector('button[data-slot="popover-trigger"]')!
    expect(trigger.textContent).toBe('Menu')
    expect(trigger.getAttribute('aria-haspopup')).toBe('dialog')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(trigger.hasAttribute('data-closed')).toBe(true)
    expect(trigger.hasAttribute('aria-controls')).toBe(false)
    expect(container.querySelector('[data-slot="popover-content"]')).toBeNull()

    expect(container.querySelector('[data-slot="dialog-backdrop"][data-open]')).toBeTruthy()
    const content = container.querySelector('[role="dialog"][data-open]')!
    expect(content.getAttribute('aria-modal')).toBe('true')
    expect(content.querySelector(`#${content.getAttribute('aria-labelledby')}`)?.textContent).toBe('Dialog')
    // The SDK links the description when it registers on the client.
    expect(content.querySelector('[data-slot="dialog-description"]')?.textContent).toBe('Details')
  })

  it('links Field labels and descriptions before hydration and renders native form state', async () => {
    const container = document.createElement('div')
    container.innerHTML = await renderToString(createSSRApp(SsrAll))

    for (const label of container.querySelectorAll('label[for]')) {
      expect(container.querySelector(`#${label.htmlFor}`), label.outerHTML).toBeTruthy()
    }
    const input = container.querySelector('input[name="email"]')!
    expect(input.id).toMatch(/^field-/)
    expect(container.querySelector(`label[for="${input.id}"]`)?.textContent?.trim()).toBe('Email')

    for (const id of ['ssr-topic', 'ssr-choice']) {
      const label = container.querySelector(`label[for="${id}"]`)!
      expect(label.id).toBeTruthy()
      expect(container.querySelector(`#${id}`)?.getAttribute('aria-labelledby')).toBe(label.id)
    }
    const trigger = container.querySelector('#ssr-topic[role="combobox"]')!
    expect(trigger.textContent).toBe('A')
    expect(trigger.getAttribute('aria-invalid')).toBe('true')
    expect(trigger.getAttribute('aria-describedby')).toBe('ssr-topic-error ssr-topic-message')
    expect(container.querySelector('#ssr-topic-error[role="alert"]')?.textContent).toBe('Try again')
    expect(container.querySelector('#ssr-topic-message')?.textContent).toBe('Choose a topic')
    expect(container.querySelector('textarea[name="topic"]')?.textContent).toBe('a')
    expect(container.querySelector('#ssr-choice[role="radiogroup"]')).toBeTruthy()
    for (const name of ['terms', 'alerts']) {
      expect(container.querySelector(`input[name="${name}"][type="checkbox"][disabled]`)).toBeTruthy()
    }
  })

  it('references the displayed Select value when there is no separate label', async () => {
    const container = document.createElement('div')
    container.innerHTML = await renderToString(h(FieldSelect, { placeholder: 'Choose a topic' }))
    const id = container.querySelector('[role="combobox"]')?.getAttribute('aria-labelledby')
    expect(container.querySelector(`#${id}`)?.textContent).toBe('Choose a topic')
  })

  it('renders stable Accordion IDs and labelled regions before client registration', async () => {
    const items = [{ id: 'one', title: 'One', content: 'First' }]
    const closed = await renderToString(h(AccordionRoot, { items }))
    expect(closed).toContain('aria-expanded="false"')
    expect(closed).toContain('data-closed')
    expect(closed).not.toContain('role="region"')

    // Pass the SDK an initial value through attrs to exercise an open panel on the server.
    const open = await renderToString(h(AccordionRoot, { items, defaultValue: ['one'] }))
    const container = document.createElement('div')
    container.innerHTML = open
    const trigger = container.querySelector('button')!
    const panel = container.querySelector('[role="region"]')!
    expect(trigger.id).toBeTruthy()
    expect(closed).toContain(`id="${trigger.id}"`)
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(panel.id).toBeTruthy()
    expect(panel.getAttribute('aria-labelledby')).toBe(trigger.id)
    // The SDK adds aria-controls only after the panel registers on the client.
    expect(open + closed).not.toContain('aria-controls')
    expect(styleAttributeValues(open + closed)).toEqual([])
  })

  it('renders Tab selection on the server only when supplied', async () => {
    const items = [{ value: 'one', label: 'One' }, { value: 'two', label: 'Two' }]
    const empty = await renderToString(h(TabRoot, { items }))
    expect(empty).toContain('role="tablist"')
    expect(empty.match(/aria-selected="false"/g)).toHaveLength(2)
    expect(empty).not.toContain('data-selected')

    const selected = await renderToString(h(TabRoot, { items, defaultValue: 'two' }))
    const container = document.createElement('div')
    container.innerHTML = selected
    expect(container.querySelector('[role="tab"][aria-selected="true"][data-selected]')?.textContent).toBe('Two')
    expect(container.querySelector('[role="tab"][aria-selected="false"]')?.textContent).toBe('One')
    expect(styleAttributeValues(empty + selected)).toEqual([])
  })

  it('renders Button link semantics before the SDK binds to the DOM', async () => {
    const props = { label: 'Read <b>docs</b>', href: 'https://example.com', external: true, type: 'submit' as const }
    const link = await renderToString(h(Button, props))
    expect(link).toMatch(/^<a /)
    expect(link).toContain('title="Read docs"')
    expect(link).toContain('Read <b>docs</b>')
    expect(link).toContain('href="https://example.com"')
    expect(link).toContain('target="_blank"')
    expect(link).toContain('rel="noopener noreferrer"')
    expect(link).not.toContain(' type=')

    const disabled = await renderToString(h(Button, { ...props, disabled: true }))
    expect(disabled).toMatch(/^<a /)
    expect(disabled).toContain('role="link"')
    expect(disabled).toContain('aria-disabled="true"')
    expect(disabled).not.toMatch(/\s(?:href|target|rel|type|disabled)[=\s>]/)
    expect(styleAttributeValues(link + disabled)).toEqual([])
  })

  it('renders CardRoot, CardHeader, and CardBody without style attributes', async () => {
    const html = await renderToString(createSSRApp({
      components: { CardRoot, CardHeader, CardBody },
      template: `
        <CardRoot color="primary" :border-size="2">
          <CardHeader title="Card title" subtitle="Card subtitle" />
          <CardBody>Card body</CardBody>
        </CardRoot>
      `,
    }))

    expect(html).toContain('Card title')
    expect(html).toContain('Card body')
    expect(styleAttributeValues(html)).toEqual([])
    expect(html).not.toContain('--card-border-size')
  })

  it('resets inherited card variables on nested cards and honors root overrides', async () => {
    const html = await renderToString(h(CardRoot, {
      css: { root: { '--card-shadow': 'var(--custom-shadow)' } },
    }, {
      default: () => [
        h(CardRoot, { color: 'primary', colorStrategy: 'image' }),
        h(CardRoot, { color: 'none', colorStrategy: 'image' }),
      ],
    }))
    const container = document.createElement('div')
    container.innerHTML = html
    const outer = container.firstElementChild!
    expect(outer.classList.contains('--card-shadow_var(--custom-shadow)')).toBe(true)
    expect(outer.classList.contains('--card-shadow_none')).toBe(false)
    expect(outer.classList.contains('--card-border-color_token(colors.border.card)')).toBe(true)
    expect(outer.children).toHaveLength(2)
    for (const card of outer.children) {
      expect([...card.classList]).toEqual(expect.arrayContaining([
        '--card-shadow_none',
        '--card-border-color_transparent',
        '--card-bg-overlay_linear-gradient(transparent)',
      ]))
    }
    expect(outer.children[0]!.classList.contains('--card-bg_linear-gradient(token(colors.primary/10))')).toBe(true)
    expect(outer.children[1]!.classList.contains('--card-bg_none')).toBe(true)
  })

  it('renders Loader, FormPrompt, and FieldInput without style attributes', async () => {
    const html = await renderToString(createSSRApp({
      components: { Loader, FormPrompt, FieldInput },
      template: `
        <Loader :size="48" />
        <FormPrompt id="prompt" name="prompt" action="https://example.com/submit" />
        <FieldInput name="secret" label="Password" type="password" autocomplete="current-password" />
      `,
    }))

    expect(html).toContain('type="password"')
    expect(html).toContain('anim-n_wfSpin')
    expect(html).toContain('autocomplete="current-password"')
    expect(styleAttributeValues(html)).toEqual([])
  })
})

describe('Accessible names before hydration', () => {
  it.each(controls)('$name renders the control attributes and label relationships', async ({ component, name, selector, composite }) => {
    const container = document.createElement('div')
    const feedback = name === 'SwitchRoot' ? {} : { message: 'Help', error: 'Invalid' }
    container.innerHTML = await renderToString(h(component, {
      ...feedback,
      'id': 'item',
      'label': 'Value',
      'maxlength': '42',
      'aria-labelledby': 'external external',
      'aria-describedby': 'more more',
      'css': { root: { color: 'primary' } },
    }))
    const control = container.querySelector(selector)!
    expect(control.id).toBe('item')
    expect(container.querySelector('label')?.htmlFor).toBe('item')
    expect(control.getAttribute('aria-labelledby')).toBe(composite ? 'item-label external' : 'external')
    if (composite) expect(container.querySelector('#item-label')?.textContent?.trim()).toBe('Value')
    expect(control.getAttribute('aria-describedby')).toBe(name === 'SwitchRoot' ? 'more' : 'item-error item-message more')
    expect(control.getAttribute('maxlength')).toBe('42')
    expect(container.firstElementChild?.hasAttribute('maxlength')).toBe(false)
    expect(container.firstElementChild?.classList.contains('c_primary')).toBe(true)

    container.innerHTML = await renderToString(h(component, { 'aria-label': 'Only name' }))
    const named = container.querySelector(selector)!
    expect(named.getAttribute('aria-label')).toBe('Only name')
    expect(named.hasAttribute('aria-labelledby')).toBe(false)
  })

  it('binds a custom control to its label and feedback', async () => {
    const container = document.createElement('div')
    container.innerHTML = await renderToString(h(Field.Base, { message: 'Help', error: 'Invalid' }, {
      default: () => [
        h(Field.Label, { label: 'Value' }),
        h(CustomInput, { 'aria-describedby': 'more' }),
        h(Field.Message),
        h(Field.Error),
      ],
    }))
    const control = container.querySelector('input')!
    expect(control.id).toBeTruthy()
    expect(container.querySelector('label')?.htmlFor).toBe(control.id)
    expect(control.getAttribute('aria-invalid')).toBe('true')
    expect(control.getAttribute('aria-describedby')).toBe(`${control.id}-error ${control.id}-message more`)
    expect(container.querySelector('#' + control.id + '-error')?.textContent).toBe('Invalid')
    expect(container.querySelector('#' + control.id + '-message')?.textContent).toBe('Help')
  })

  it('gives an empty Select a name without referencing an empty span', async () => {
    const container = document.createElement('div')
    container.innerHTML = await renderToString(h(FieldSelect))
    const trigger = container.querySelector('[role="combobox"]')!
    expect(trigger.getAttribute('aria-label')).toBe('Select an option')
    expect(trigger.hasAttribute('aria-labelledby')).toBe(false)
  })

  it('names titleless dialogs and respects a custom header target', async () => {
    const container = document.createElement('div')
    container.innerHTML = await renderToString(h(DialogRoot, { 'open': true, 'aria-label': 'Edit' }))
    const dialog = container.querySelector('[role="dialog"]')!
    expect(dialog.getAttribute('aria-label')).toBe('Edit')
    expect(dialog.hasAttribute('aria-labelledby')).toBe(false)
    expect(dialog.querySelector('button[aria-label="Close"]')).toBeTruthy()
    container.innerHTML = await renderToString(h(DialogRoot, { 'open': true, 'aria-labelledby': 'heading' }, {
      header: () => h('h2', { id: 'heading' }, 'My title'),
    }))
    expect(container.querySelector('[role="dialog"]')?.getAttribute('aria-labelledby')).toBe('heading')
    expect(container.querySelector('#heading')?.textContent).toBe('My title')
  })

  it('places both forms of accessible name on the tablist', async () => {
    const container = document.createElement('div')
    for (const key of ['aria-label', 'aria-labelledby']) {
      container.innerHTML = await renderToString(h(TabRoot, { [key]: 'sections' }))
      expect(container.firstElementChild?.hasAttribute(key)).toBe(false)
      expect(container.querySelector('[role="tablist"]')?.getAttribute(key)).toBe('sections')
    }
  })

  it('uses rendered Flyout text or a plain name and explicitly names prompt textareas', async () => {
    const container = document.createElement('div')
    container.innerHTML = await renderToString(h(FlyoutRoot, { label: '<b>Browse</b>' }))
    expect(container.querySelector('button b')?.textContent).toBe('Browse')
    expect(container.querySelector('button')?.hasAttribute('aria-label')).toBe(false)
    container.innerHTML = await renderToString(h(FlyoutRoot, { ariaLabel: 'Browse' }))
    expect(container.querySelector('button')?.getAttribute('aria-label')).toBe('Browse')
    const props = { name: 'ask', id: 'ask', action: '/send' }
    container.innerHTML = await renderToString(h(FormPrompt, { ...props, ariaLabel: 'Question' }))
    expect(container.querySelector('textarea[name="message"]')?.getAttribute('aria-label')).toBe('Question')
    container.innerHTML = await renderToString(h(FormPrompt, props))
    expect(container.querySelector('textarea')?.getAttribute('aria-label')).toBe('Message')
  })
})
