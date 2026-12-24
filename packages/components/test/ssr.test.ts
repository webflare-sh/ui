import { describe, it, expect } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import SsrAll from './ssr-all.vue'
import AccordionRoot from '../src/components/Accordion/AccordionRoot.vue'
import Button from '../src/components/Button/Button.vue'
import CardBody from '../src/components/Card/CardBody.vue'
import CardHeader from '../src/components/Card/CardHeader.vue'
import CardRoot from '../src/components/Card/CardRoot.vue'
import FieldInput from '../src/components/Field/FieldInput.vue'
import FormPrompt from '../src/components/Form/FormPrompt.vue'
import Loader from '../src/components/Loader/Loader.vue'
import ProgressRoot from '../src/components/Progress/ProgressRoot.vue'
import TabRoot from '../src/components/Tab/TabRoot.vue'

function styleAttributeValues(html: string): string[] {
  return [...html.matchAll(/\sstyle=(["'])(.*?)\1/g)].map(match => match[2] ?? '')
}

function isThirdPartyPrimitiveStyle(style: string): boolean {
  const normalized = style.replace(/\s+/g, '')
  return (
    style.includes('--reka-')
    || style.includes('clip:rect(0, 0, 0, 0)')
    || style.includes('clip-path:inset(50%)')
    || normalized === 'outline:none;'
    || normalized === 'pointer-events:none;'
  )
}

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
    expect(html).not.toContain('--progress-value')

    for (const style of styleAttributeValues(html)) {
      expect(style, `unexpected inline style="${style}"`).toSatisfy(isThirdPartyPrimitiveStyle)
    }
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
    const props = { label: 'Read <b>docs</b>', to: 'https://example.com', external: true, type: 'submit' as const }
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

  it('renders Loader, Progress, FormPrompt, and FieldInput without style attributes', async () => {
    const html = await renderToString(createSSRApp({
      components: { Loader, ProgressRoot, FormPrompt, FieldInput },
      template: `
        <Loader :size="48" />
        <ProgressRoot :model-value="50" />
        <FormPrompt id="prompt" name="prompt" action="https://example.com/submit" />
        <FieldInput name="secret" label="Password" type="password" autocomplete="current-password" />
      `,
    }))

    expect(html).toContain('type="password"')
    expect(html).toContain('autocomplete="current-password"')
    expect(styleAttributeValues(html)).toEqual([])
  })
})
