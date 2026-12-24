import { afterEach, describe, expect, it } from 'vitest'
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import AccordionRoot from '../src/components/Accordion/AccordionRoot.vue'

enableAutoUnmount(afterEach)

const items = [
  { id: 'one', title: 'First <em>title</em>', content: 'First <strong>panel</strong>', icon: 'check-bold' },
  { id: 'two', title: 'Two', content: 'Second' },
  { id: 'three', title: 'Three', content: 'Third' },
]

describe('Accordion', () => {
  it('opens and closes multiple items independently by default', async () => {
    const wrapper = mount(AccordionRoot, { props: { items } })
    const first = wrapper.get('button')
    const second = wrapper.findAll('button')[1]!
    expect(wrapper.find('[role="region"]').exists()).toBe(false)
    expect(first.attributes('data-closed')).toBeDefined()

    await first.trigger('click')
    await second.trigger('click')
    expect(wrapper.findAll('[role="region"][data-open]')).toHaveLength(2)
    await first.trigger('click')
    expect(first.attributes('aria-expanded')).toBe('false')
    expect(second.attributes('aria-expanded')).toBe('true')
    await second.trigger('click')
    expect(wrapper.find('[role="region"]').exists()).toBe(false)
  })

  it('only replaces the open item in single mode', async () => {
    const wrapper = mount(AccordionRoot, { props: { items, type: 'single' } })
    const first = wrapper.get('button')
    const second = wrapper.findAll('button')[1]!

    await first.trigger('click')
    expect(first.attributes('aria-disabled')).toBe('true')
    await first.trigger('click')
    expect(first.attributes('aria-expanded')).toBe('true')
    await second.trigger('click')
    expect(first.attributes('aria-expanded')).toBe('false')
    expect(second.attributes('aria-expanded')).toBe('true')
    expect(wrapper.get('[role="region"]').text()).toBe('Second')
  })

  it('links each mounted region to its trigger with stable IDs across reordering and reopening', async () => {
    const wrapper = mount(AccordionRoot, { props: { items } })
    const trigger = wrapper.get('button')
    const id = trigger.attributes('id')
    expect(id).toBeTruthy()
    expect(new Set(wrapper.findAll('button').map(button => button.attributes('id'))).size).toBe(items.length)
    expect(trigger.attributes('aria-controls')).toBeUndefined()

    await trigger.trigger('click')
    await flushPromises()
    const panel = wrapper.get('[role="region"]')
    const panelId = panel.attributes('id')
    expect(panelId).toBeTruthy()
    expect(panel.attributes('aria-labelledby')).toBe(id)
    expect(trigger.attributes('aria-controls')).toBe(panelId)
    expect(trigger.attributes('aria-expanded')).toBe('true')

    await trigger.trigger('click')
    await flushPromises()
    expect(trigger.attributes('aria-controls')).toBeUndefined()
    await wrapper.setProps({ items: items.toReversed() })
    const reordered = wrapper.findAll('button').at(-1)!
    expect(reordered.attributes('id')).toBe(id)
    await reordered.trigger('click')
    expect(wrapper.get('[role="region"]').attributes('id')).toBe(panelId)
  })

  it.each(['Enter', ' '])('allows native button activation with %j', async (key) => {
    const wrapper = mount(AccordionRoot, { props: { items }, attachTo: document.body })
    const button = wrapper.get('button').element
    button.focus()
    expect(button.type).toBe('button')

    for (const expanded of ['true', 'false']) {
      // Happy DOM does not synthesize a click for an uncanceled native button key.
      const down = button.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
      const up = button.dispatchEvent(new KeyboardEvent('keyup', { key, bubbles: true, cancelable: true }))
      if (down && up) button.click()
      await flushPromises()
      expect(button.getAttribute('aria-expanded')).toBe(expanded)
    }
  })

  it.each([
    { orientation: 'vertical', next: 'ArrowDown', prev: 'ArrowUp', ignored: ['ArrowLeft', 'ArrowRight'] },
    { orientation: 'horizontal', next: 'ArrowRight', prev: 'ArrowLeft', ignored: ['ArrowUp', 'ArrowDown'] },
  ] as const)('wraps $orientation focus, supports Home and End and ignores perpendicular keys', async ({ orientation, next, prev, ignored }) => {
    const wrapper = mount(AccordionRoot, { props: { items, orientation }, attachTo: document.body })
    const triggers = wrapper.findAll('button')
    const first = triggers[0]!
    const middle = triggers[1]!
    const last = triggers[2]!
    first.element.focus()
    for (const key of ignored) {
      await first.trigger('keydown', { key })
      expect(document.activeElement).toBe(first.element)
    }
    await first.trigger('keydown', { key: prev })
    expect(document.activeElement).toBe(last.element)
    await last.trigger('keydown', { key: next })
    expect(document.activeElement).toBe(first.element)
    await first.trigger('keydown', { key: next })
    expect(document.activeElement).toBe(middle.element)
    await middle.trigger('keydown', { key: 'End' })
    expect(document.activeElement).toBe(last.element)
    await last.trigger('keydown', { key: 'Home' })
    expect(document.activeElement).toBe(first.element)
    expect(wrapper.find('[data-open]').exists()).toBe(false)
  })

  it('reverses horizontal navigation in RTL', async () => {
    const wrapper = mount(AccordionRoot, {
      props: { items, orientation: 'horizontal' },
      attrs: { dir: 'rtl' },
      attachTo: document.body,
    })
    const first = wrapper.get('button')
    const second = wrapper.findAll('button')[1]!
    first.element.focus()
    await first.trigger('keydown', { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(second.element)
    await second.trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement).toBe(first.element)
  })

  it('renders trusted titles, content, icons and css overrides', async () => {
    const wrapper = mount(AccordionRoot, {
      props: { items, css: { trigger: { letterSpacing: '1px' }, content: { marginTop: '4px' } } },
    })
    expect(wrapper.get('button.ls_1px em').text()).toBe('title')
    expect(wrapper.find('button .icon-check-bold').exists()).toBe(true)
    await wrapper.get('button').trigger('click')
    expect(wrapper.get('[role="region"].mt_4px strong').text()).toBe('panel')
  })

  it('passes the item to all three slots and ignores keys from descendants and panel controls', async () => {
    const wrapper = mount(AccordionRoot, {
      props: { items },
      slots: {
        icon: '<template #icon="{ item }"><i>{{ item.id }}</i></template>',
        title: '<template #title="{ item }"><b>{{ item.title }}</b></template>',
        content: '<template #content="{ item }"><button>{{ item.id }}</button></template>',
      },
      attachTo: document.body,
    })
    const trigger = wrapper.get('button')
    expect(trigger.get('i').text()).toBe('one')
    expect(trigger.find('.icon-check-bold').exists()).toBe(false)
    trigger.element.focus()
    await trigger.get('i').trigger('keydown', { key: 'End' })
    expect(document.activeElement).toBe(trigger.element)
    await trigger.trigger('click')
    expect(wrapper.get('b').text()).toBe('First <em>title</em>')
    const control = wrapper.get<HTMLButtonElement>('[role="region"] button')
    expect(control.text()).toBe('one')
    control.element.focus()
    await control.trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(control.element)
  })
})
