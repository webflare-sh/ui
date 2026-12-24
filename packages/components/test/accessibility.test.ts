import { afterEach, describe, expect, it, vi } from 'vitest'
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { h } from 'vue'
import Field from '../src/components/Field'
import TabRoot from '../src/components/Tab/TabRoot.vue'
import FlyoutRoot from '../src/components/Flyout/FlyoutRoot.vue'
import DialogRoot from '../src/components/Dialog/DialogRoot.vue'
import FormPrompt from '../src/components/Form/FormPrompt.vue'
import { controls, CustomInput, fields } from './fieldCases'

enableAutoUnmount(afterEach)

describe('Field bindings', () => {
  it.each(controls)('$name forwards names, native attributes and listeners to the control', async ({ component, selector }) => {
    const onFocus = vi.fn()
    const wrapper = mount(component, {
      attrs: {
        'aria-label': 'Value',
        'aria-describedby': 'hint hint',
        'maxlength': '42',
        'autocomplete': 'off',
        'onFocus': onFocus,
        'class': 'custom',
      },
    })
    const control = wrapper.get(selector)
    expect(control.attributes()).toMatchObject({
      'aria-label': 'Value',
      'aria-describedby': 'hint',
      'maxlength': '42',
      'autocomplete': 'off',
    })
    expect(control.attributes('aria-labelledby')).toBeUndefined()
    expect(control.classes()).toContain('custom')
    expect(wrapper.findAll('[maxlength]')).toHaveLength(1)
    expect(wrapper.attributes('aria-label')).toBeUndefined()
    expect(wrapper.attributes('aria-describedby')).toBeUndefined()
    await control.trigger('focus')
    expect(onFocus).toHaveBeenCalledOnce()
  })

  it.each(fields)('$name links feedback and visible labels and applies each override', async ({ component, selector, composite, inline }) => {
    const wrapper = mount(component, {
      props: {
        id: 'item', label: 'Value', message: 'Help', error: 'Invalid', required: true,
        css: {
          root: { gap: 'xl' }, label: { color: 'primary' }, control: { color: 'black' },
          message: { color: 'blue.500' }, error: { color: 'red.500' }, footer: { gap: 'lg' },
        },
      },
      attrs: { 'aria-labelledby': 'extra  extra', 'aria-describedby': 'more item-message more' },
    })
    const control = wrapper.get(selector)
    const label = wrapper.get('label')
    expect(label.attributes('for')).toBe(control.attributes('id'))
    expect(label.text()).toContain('*')
    expect(control.attributes('aria-labelledby')).toBe(composite ? 'item-label extra' : 'extra')
    if (composite) expect(label.attributes('id')).toBe('item-label')
    expect(control.attributes('aria-describedby')).toBe('item-error item-message more')
    expect(control.attributes('aria-invalid')).toBe('true')
    expect(wrapper.classes()).toContain('gap_xl')
    expect(wrapper.classes()).not.toContain('gap_xs')
    expect((inline ? label.get('span.c_primary') : label).classes()).toContain('c_primary')
    expect(control.classes()).toContain('c_black')
    expect(wrapper.get('#item-message').classes()).toContain('c_blue.500')
    expect(wrapper.get('#item-error').classes()).toContain('c_red.500')
    expect(wrapper.get('#item-error').element.parentElement?.classList.contains('gap_lg')).toBe(true)
    await wrapper.setProps({ error: null })
    expect(control.attributes('aria-describedby')).toBe('item-message more')
    expect(control.attributes('aria-invalid')).toBe('false')
  })

  it('keeps switch and URL groups separate from the field root', () => {
    const root = { color: 'primary' } as const
    const toggle = mount(Field.Switch, {
      props: { label: 'Alerts', css: { root, track: { color: 'black' }, thumb: { color: 'white' }, label: { color: 'neutral' } } },
    })
    expect(toggle.classes()).toContain('c_primary')
    expect(toggle.get('label').classes()).not.toContain('c_primary')
    expect(toggle.get('label .c_neutral').text()).toBe('Alerts')
    expect(toggle.get('button').classes()).toContain('c_black')
    expect(toggle.get('[data-slot="switch-thumb"]').classes()).toContain('c_white')

    const url = mount(Field.Url, { props: { css: { root, group: { color: 'neutral' }, protocol: { color: 'black' }, input: { color: 'white' } } } })
    expect(url.classes()).toContain('c_primary')
    expect(url.get('div.c_primary > div').classes()).toContain('c_neutral')
    expect(url.get('button').classes()).toContain('c_black')
    expect(url.get('input').classes()).toContain('c_white')
  })

  it('binds a custom control to one context and styles the independent parts', async () => {
    const css = { root: { color: 'primary' } } as const
    const wrapper = mount(Field.Base, {
      props: { message: 'Hint', error: 'Invalid', css },
      slots: {
        default: () => [
          h(Field.Label, { label: 'Custom', css }),
          h(Field.Required, { css }),
          h(CustomInput, { 'aria-describedby': 'another' }),
          h(Field.Message, { css }),
          h(Field.Error, { css }),
        ],
      },
    })
    const input = wrapper.get('input')
    const id = input.element.id
    expect(id).toBeTruthy()
    expect(wrapper.get('label').attributes('for')).toBe(id)
    expect(wrapper.classes()).toContain('c_primary')
    expect(wrapper.findAll('label.c_primary, span.c_primary')).toHaveLength(4)
    expect(input.attributes('aria-describedby')).toBe(`${id}-error ${id}-message another`)
    expect(input.attributes('aria-invalid')).toBe('true')
    await wrapper.setProps({ id: 'custom', error: null })
    expect(input.element.id).toBe('custom')
    expect(input.attributes('aria-invalid')).toBe('false')
    expect(input.attributes('aria-describedby')).toBe('custom-message another')
    expect(wrapper.get('#custom-message').text()).toBe('Hint')
  })

  it('names an empty Select without referencing empty text', async () => {
    const wrapper = mount(Field.Select, { props: { options: [{ label: 'Apple', value: 'a' }] } })
    const trigger = wrapper.get('button')
    expect(trigger.attributes('aria-label')).toBe('Select an option')
    expect(trigger.attributes('aria-labelledby')).toBeUndefined()
    await wrapper.setProps({ modelValue: 'a' })
    expect(wrapper.get('#' + trigger.attributes('aria-labelledby')).text()).toBe('Apple')
    await wrapper.setProps({ label: 'Fruit' })
    expect(trigger.attributes('aria-labelledby')).toBe(wrapper.get('label').attributes('id'))
  })

  it('submits named fields once and validates unnamed radios without submitting them', async () => {
    const wrapper = mount({
      render: () => h('form', [
        h(Field.Input, { name: 'title' }),
        h(Field.Textarea, { name: 'notes' }),
        h(Field.Select, { name: 'fruit', modelValue: 'a', options: [{ label: 'Apple', value: 'a' }] }),
        h(Field.Checkbox, { name: 'terms', modelValue: true }),
        h(Field.Switch, { name: 'enabled', modelValue: true }),
        h(Field.Url, { name: 'site', modelValue: 'example.com', disabled: true }),
        h(Field.RadioGroup, { required: true, options: [{ label: 'A', value: 'a' }] }),
      ]),
    }, { attachTo: document.body })
    const form = wrapper.get('form').element
    await wrapper.get('input[name="title"]').setValue('Draft')
    await wrapper.get('textarea[name="notes"]').setValue('Note')
    expect(form.checkValidity()).toBe(false)
    await wrapper.get('[role="radio"]').trigger('click')
    expect(form.checkValidity()).toBe(true)
    expect([...new FormData(form)]).toEqual([
      ['title', 'Draft'], ['notes', 'Note'], ['fruit', 'a'], ['terms', 'on'], ['enabled', 'on'],
    ])
  })
})

describe('Accessible names', () => {
  it('keeps Tab classes on the wrapper and puts the name on the list', async () => {
    const wrapper = mount(TabRoot, { attrs: { 'class': 'outer', 'aria-label': 'Sections' } })
    expect(wrapper.classes()).toContain('outer')
    expect(wrapper.attributes('aria-label')).toBeUndefined()
    const list = wrapper.get('[role="tablist"]')
    expect(list.attributes('aria-label')).toBe('Sections')
    await wrapper.setProps({ ariaLabelledby: 'heading' })
    expect(list.attributes('aria-labelledby')).toBe('heading')
  })

  it('names dialog content without requiring a built-in title', async () => {
    const wrapper = mount(DialogRoot, { props: { open: true }, attrs: { 'aria-label': 'Edit' }, attachTo: document.body })
    await flushPromises()
    const dialog = document.querySelector('[role="dialog"]')!
    expect(dialog.getAttribute('aria-label')).toBe('Edit')
    expect(dialog.hasAttribute('aria-labelledby')).toBe(false)
    await wrapper.setProps({ ariaLabelledby: 'external' })
    expect(dialog.getAttribute('aria-labelledby')).toBe('external')
  })

  it('uses the rendered Flyout label unless a plain name is given', async () => {
    const wrapper = mount(FlyoutRoot, { props: { label: '<b>Browse</b>' } })
    const button = wrapper.get('button')
    expect(button.get('b').text()).toBe('Browse')
    expect(button.attributes('aria-label')).toBeUndefined()
    await wrapper.setProps({ ariaLabel: 'Browse topics' })
    expect(button.attributes('aria-label')).toBe('Browse topics')
  })

  it('names the prompt without controlling its value', async () => {
    const wrapper = mount(FormPrompt, { props: { id: 'ask', name: 'ask', action: '/send' } })
    const textarea = wrapper.get('textarea')
    expect(textarea.attributes('aria-label')).toBe('Message')
    await textarea.setValue('Hello')
    await wrapper.setProps({ placeholder: 'Type here' })
    expect(textarea.attributes('aria-label')).toBe('Type here')
    await wrapper.setProps({ ariaLabel: 'Ask' })
    expect(textarea.attributes('aria-label')).toBe('Ask')
    expect(new FormData(wrapper.get('form').element).get('message')).toBe('Hello')
  })
})
