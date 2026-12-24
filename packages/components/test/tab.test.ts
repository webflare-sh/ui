import { afterEach, describe, expect, it } from 'vitest'
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { h } from 'vue'
import TabRoot from '../src/components/Tab/TabRoot.vue'
import TabItem from '../src/components/Tab/TabItem.vue'

enableAutoUnmount(afterEach)

const items = [
  { value: 'one', label: '<em>One</em>', icon: 'check-bold' },
  { value: 'two', label: 'Two' },
  { value: 'three', label: 'Three' },
]

describe('Tab', () => {
  it('keeps the parent selection after a rejected update and separates the list styles', async () => {
    const wrapper = mount(TabRoot, {
      attrs: { id: 'tabs' },
      props: { items, modelValue: 'two', css: { root: { color: 'primary' }, list: { color: 'black' } } },
    })
    expect(wrapper.attributes('id')).toBe('tabs')
    expect(wrapper.classes()).toContain('c_primary')
    expect(wrapper.get('[role="tablist"]').classes()).toContain('c_black')
    await wrapper.get('[role="tab"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([['one']])
    expect(wrapper.emitted('change')).toEqual([[{ value: 'one', direction: 'prev' }]])
    expect(wrapper.get('[data-selected]').text()).toBe('Two')
  })

  it('follows external model changes without emitting updates', async () => {
    const wrapper = mount(TabRoot, { props: { items, defaultValue: 'two', modelValue: 'one' } })
    expect(wrapper.get('[data-selected]').text()).toBe('One')
    await wrapper.setProps({ modelValue: 'three' })
    expect(wrapper.get('[data-selected]').text()).toBe('Three')
    await wrapper.setProps({ modelValue: undefined })
    expect(wrapper.find('[data-selected]').exists()).toBe(false)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(wrapper.emitted('change')).toBeUndefined()
  })

  it('starts unselected without an initial value and emits only on selection', async () => {
    const wrapper = mount(TabRoot, { props: { items } })
    await flushPromises()
    expect(wrapper.find('[data-selected]').exists()).toBe(false)
    expect(wrapper.findAll('[role="tab"][aria-selected="false"]')).toHaveLength(items.length)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(wrapper.emitted('change')).toBeUndefined()

    await wrapper.get('[role="tab"]').trigger('click')
    expect(wrapper.get('[data-selected]').attributes('aria-selected')).toBe('true')
    expect(wrapper.emitted('update:modelValue')).toEqual([['one']])
    expect(wrapper.emitted('change')).toEqual([[{ value: 'one' }]])
  })

  it('uses defaultValue and emits one update and change per selection in items order', async () => {
    const wrapper = mount(TabRoot, { props: { items, defaultValue: 'two' } })
    expect(wrapper.get('[data-selected]').text()).toBe('Two')
    const tabs = wrapper.findAll<HTMLButtonElement>('[role="tab"]')
    await tabs[2]!.trigger('click')
    await tabs[2]!.trigger('click')
    await tabs[0]!.trigger('click')
    expect(wrapper.get('[data-selected]').text()).toBe('One')
    expect(wrapper.emitted('update:modelValue')).toEqual([['three'], ['one']])
    expect(wrapper.emitted('change')).toEqual([
      [{ value: 'three', direction: 'next' }],
      [{ value: 'one', direction: 'prev' }],
    ])
  })

  it.each([
    { orientation: 'horizontal', next: 'ArrowRight', prev: 'ArrowLeft', ignored: 'ArrowDown' },
    { orientation: 'vertical', next: 'ArrowDown', prev: 'ArrowUp', ignored: 'ArrowRight' },
  ] as const)('moves selection along the $orientation axis and wraps by default', async ({ orientation, next, prev, ignored }) => {
    const wrapper = mount(TabRoot, {
      props: { items, defaultValue: 'one', orientation },
      attachTo: document.body,
    })
    const tabs = wrapper.findAll<HTMLButtonElement>('[role="tab"]')
    const first = tabs[0]!
    const last = tabs[2]!
    first.element.focus()
    await first.trigger('keydown', { key: ignored })
    expect(document.activeElement).toBe(first.element)
    await first.trigger('keydown', { key: prev })
    expect(document.activeElement).toBe(last.element)
    expect(wrapper.get('[data-selected]').text()).toBe('Three')
    await last.trigger('keydown', { key: next })
    expect(document.activeElement).toBe(first.element)
    await first.trigger('keydown', { key: next })
    expect(document.activeElement).toBe(tabs[1]!.element)
    expect(wrapper.emitted('update:modelValue')).toEqual([['three'], ['one'], ['two']])
  })

  it('stops at either end when loop is false', async () => {
    const wrapper = mount(TabRoot, {
      props: { items, defaultValue: 'one', loop: false },
      attachTo: document.body,
    })
    const tabs = wrapper.findAll<HTMLButtonElement>('[role="tab"]')
    const first = tabs[0]!
    const last = tabs[2]!
    first.element.focus()
    await first.trigger('keydown', { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(first.element)
    await first.trigger('keydown', { key: 'End' })
    await last.trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement).toBe(last.element)
    expect(wrapper.emitted('update:modelValue')).toEqual([['three']])
  })

  it('allows arrow focus on a disabled tab without selecting it', async () => {
    const wrapper = mount(TabRoot, {
      props: { items: items.map(item => ({ ...item, disabled: item.value === 'two' })), defaultValue: 'one' },
      attachTo: document.body,
    })
    const disabled = wrapper.get('[role="tab"][aria-disabled="true"]')
    const first = wrapper.get<HTMLButtonElement>('[role="tab"]')
    first.element.focus()
    await first.trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement).toBe(disabled.element)
    await disabled.trigger('click')
    expect(wrapper.get('[data-selected]').text()).toBe('One')
    expect(wrapper.emitted('change')).toBeUndefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()

    await disabled.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.get('[data-selected]').text()).toBe('Three')
    expect(wrapper.emitted('update:modelValue')).toEqual([['three']])
  })

  it('renders HTML and icons before slotted items and reports DOM order across slots', async () => {
    const wrapper = mount(TabRoot, {
      props: { items, defaultValue: 'three' },
      slots: {
        default: () => h(TabItem, { value: 'more', label: 'Fallback' }, {
          icon: () => h('i', '+'),
          default: () => h('b', 'More'),
        }),
      },
    })
    const tabs = wrapper.findAll<HTMLButtonElement>('[role="tab"]')
    expect(tabs).toHaveLength(4)
    const first = tabs[0]!
    const slotted = tabs[3]!
    expect(first.get('em').text()).toBe('One')
    expect(first.find('.icon-check-bold').exists()).toBe(true)
    expect(slotted.get('i').text()).toBe('+')
    expect(slotted.get('b').text()).toBe('More')
    expect(slotted.text()).not.toContain('Fallback')
    await slotted.trigger('click')
    await first.trigger('click')
    expect(wrapper.emitted('change')).toEqual([
      [{ value: 'more', direction: 'next' }],
      [{ value: 'one', direction: 'prev' }],
    ])
  })
})
