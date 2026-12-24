import { h, nextTick } from 'vue'
import { describe, it, expect, afterEach, vi } from 'vitest'
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import Button from '../src/components/Button/Button.vue'
import FlyoutDropdown from '../src/components/Flyout/FlyoutDropdown.vue'
import FlyoutRoot from '../src/components/Flyout/FlyoutRoot.vue'

enableAutoUnmount(afterEach)

function mountFlyout(props: Record<string, unknown> = {}, trigger?: string) {
  return mount(FlyoutRoot, {
    props: { label: 'Menu', ...props },
    slots: {
      default: '<a href="#one">One</a>',
      ...(trigger && { trigger: `<template #trigger="{ open, triggerProps }">${trigger}</template>` }),
    },
    global: { components: { WfButton: Button } },
    attachTo: document.body,
  })
}

const panel = () => document.querySelector<HTMLElement>('[data-slot="popover-content"]')
// Leave the SDK hover bridge around the trigger and content.
const pointer = (type: string, pointerType = 'mouse') => new PointerEvent(type, { pointerType, clientX: 100 })

afterEach(() => {
  vi.useRealTimers()
})

describe('Flyout', () => {
  it('toggles on click and links the trigger to the panel', async () => {
    const trigger = mountFlyout().get('button')
    expect(trigger.attributes('aria-haspopup')).toBe('dialog')
    expect(trigger.attributes('aria-expanded')).toBe('false')
    expect(panel()).toBeNull()

    await trigger.trigger('click')
    expect(trigger.attributes('aria-expanded')).toBe('true')
    expect(trigger.classes()).toContain('active')
    expect(trigger.attributes('aria-controls')).toBe(panel()!.id)
    expect(panel()!.getAttribute('aria-labelledby')).toBe(trigger.element.id)
    expect(panel()!.getAttribute('role')).toBe('dialog')
    expect(panel()!.hasAttribute('aria-modal')).toBe(false)

    await trigger.trigger('click')
    expect(trigger.attributes('aria-expanded')).toBe('false')
  })

  it('opens on mouse hover without moving focus and closes 150ms after leaving', async () => {
    vi.useFakeTimers()
    const trigger = mountFlyout().get('button')
    trigger.element.focus()
    trigger.element.dispatchEvent(pointer('pointerenter'))
    await nextTick()
    expect(trigger.attributes('aria-expanded')).toBe('true')
    expect(document.activeElement).toBe(trigger.element)

    trigger.element.dispatchEvent(pointer('pointerleave'))
    await vi.advanceTimersByTimeAsync(149)
    expect(trigger.attributes('aria-expanded')).toBe('true')
    await vi.advanceTimersByTimeAsync(1)
    expect(trigger.attributes('aria-expanded')).toBe('false')
  })

  it('pins a hover-opened flyout on click until the next press', async () => {
    vi.useFakeTimers()
    const trigger = mountFlyout().get('button')
    trigger.element.dispatchEvent(pointer('pointerenter'))
    await nextTick()
    await trigger.trigger('click')
    trigger.element.dispatchEvent(pointer('pointerleave'))
    await vi.advanceTimersByTimeAsync(500)
    expect(trigger.attributes('aria-expanded')).toBe('true')
    await trigger.trigger('click')
    expect(trigger.attributes('aria-expanded')).toBe('false')
  })

  it.each(['touch', 'pen'])('ignores %s hover but still allows a press', async (pointerType) => {
    const trigger = mountFlyout().get('button')
    trigger.element.dispatchEvent(pointer('pointerenter', pointerType))
    await nextTick()
    expect(trigger.attributes('aria-expanded')).toBe('false')
    await trigger.trigger('click')
    expect(trigger.attributes('aria-expanded')).toBe('true')
  })

  it('dismisses a hover preview on Escape', async () => {
    const trigger = mountFlyout().get('button')
    trigger.element.dispatchEvent(pointer('pointerenter'))
    await flushPromises()
    expect(panel()).toBeTruthy()
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    await flushPromises()
    expect(trigger.attributes('aria-expanded')).toBe('false')
  })

  it('respects openOnHover=false', async () => {
    const trigger = mountFlyout({ openOnHover: false }).get('button')
    trigger.element.dispatchEvent(pointer('pointerenter'))
    await nextTick()
    expect(trigger.attributes('aria-expanded')).toBe('false')
  })

  it.each([
    ['button', '<button v-bind="triggerProps" class="custom">{{ open ? "Close" : "Show" }}</button>'],
    ['WfButton', '<WfButton v-bind="triggerProps" class="custom" :label="open ? \'Close\' : \'Show\'" />'],
  ])('binds a single custom %s and restores focus on Escape', async (component, template) => {
    const wrapper = mountFlyout({}, template)
    const trigger = wrapper.get('button')
    expect(wrapper.findAll('button')).toHaveLength(1)
    expect(trigger.classes()).toContain('custom')
    expect(trigger.attributes('data-slot')).toBe(component === 'WfButton' ? 'button' : 'popover-trigger')
    expect(trigger.text()).toBe('Show')
    expect(trigger.attributes('aria-expanded')).toBe('false')
    expect(trigger.attributes('aria-haspopup')).toBe('dialog')

    await trigger.trigger('click')
    expect(trigger.text()).toBe('Close')
    expect(trigger.attributes('aria-expanded')).toBe('true')
    expect(trigger.attributes('aria-controls')).toBe(panel()!.id)
    expect(panel()!.getAttribute('aria-labelledby')).toBe(trigger.element.id)
    await trigger.trigger('click')
    expect(trigger.attributes('aria-expanded')).toBe('false')

    await trigger.trigger('click')
    await flushPromises()
    const link = panel()!.querySelector('a')!
    expect(document.activeElement).toBe(link)
    link.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    await flushPromises()
    expect(trigger.attributes('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(trigger.element)
  })

  it.each(['start', 'end'] as const)('aligns to %s', async (align) => {
    const trigger = mountFlyout({ align }).get('button')
    await trigger.trigger('click')
    await flushPromises()
    expect(panel()!.getAttribute('data-side')).toBe('bottom')
    expect(panel()!.getAttribute('data-align')).toBe(align)
  })

  it('lets the dropdown override alignment and style its panel root', async () => {
    const wrapper = mount(FlyoutRoot, {
      props: { label: 'Menu', align: 'end' },
      slots: { dropdown: () => h(FlyoutDropdown, { align: 'start', css: { root: { color: 'primary' } } }) },
      attachTo: document.body,
    })
    await wrapper.get('button').trigger('click')
    await flushPromises()
    expect(panel()?.getAttribute('data-align')).toBe('start')
    expect(panel()?.classList.contains('c_primary')).toBe(true)
  })

  it('renders the label as HTML', () => {
    const trigger = mountFlyout({ label: 'A <b>B</b>', icon: 'check-bold' }).get('button')
    expect(trigger.get('b').text()).toBe('B')
    expect(trigger.get('.icon.icon-check-bold').attributes('aria-hidden')).toBe('true')
    expect(trigger.attributes('aria-label')).toBeUndefined()
  })
})
