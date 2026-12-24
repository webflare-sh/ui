import { afterEach, onTestFinished, describe, it, expect } from 'vitest'
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import FieldCheckbox from '../src/components/Field/FieldCheckbox.vue'
import FieldLabel from '../src/components/Field/FieldLabel.vue'
import FieldRadioGroup from '../src/components/Field/FieldRadioGroup.vue'
import FieldInput from '../src/components/Field/FieldInput.vue'
import ControlInput from '../src/internal/controls/ControlInput.vue'
import FieldError from '../src/components/Field/FieldError.vue'
import FieldSelect from '../src/components/Field/FieldSelect.vue'
import FieldTextarea from '../src/components/Field/FieldTextarea.vue'
import FieldUrl from '../src/components/Field/FieldUrl.vue'
import { fieldStyles } from '../src/components/Field/styles'
import { formPromptStyles } from '../src/components/Form/styles'
import { controlStyles } from '../src/internal/controls/controlStyles'

enableAutoUnmount(afterEach)

const textLikeTypes = ['text', 'email', 'url', 'tel', 'search', 'password', 'number', 'date'] as const

describe('form control font', () => {
  it('inherits the app font on input, textarea, and select triggers', () => {
    expect(controlStyles.raw()).toMatchObject({ fontFamily: 'inherit' })
  })

  it('inherits the app font on the prompt textarea', () => {
    expect(formPromptStyles.raw().textarea).toMatchObject({ fontFamily: 'inherit' })
  })
})

describe('Field', () => {
  it('associates the label with the named input', () => {
    const wrapper = mount(FieldInput, {
      props: {
        name: 'email',
        label: 'Email',
      },
    })

    const input = wrapper.get('input')
    const label = wrapper.get('label')
    const inputId = input.attributes('id')

    expect(input.attributes('name')).toBe('email')
    expect(inputId).toBeTruthy()
    expect(label.attributes('for')).toBe(inputId)
    expect(label.text()).toContain('Email')
  })

  it('honors an explicit label target, size and disabled state', () => {
    const wrapper = mount(FieldLabel, { props: { label: 'Name', for: 'person', size: 'lg', disabled: true } })
    expect(wrapper.get('label').attributes()).toMatchObject({
      'for': 'person',
      'aria-disabled': 'true',
      'class': fieldStyles({ size: 'lg' }).label,
    })
  })

  it('keeps number input values as strings and displays null as empty', async () => {
    const wrapper = mount(FieldInput, { props: { type: 'number', modelValue: null } })
    const input = wrapper.get('input')
    expect(input.element.value).toBe('')
    await input.setValue('42')
    await input.setValue('')
    expect(wrapper.emitted('update:modelValue')).toEqual([['42'], ['']])
  })

  it('emits the composed text once when composition ends', async () => {
    const wrapper = mount(FieldInput)
    const input = wrapper.get('input')
    await input.trigger('compositionstart')
    input.element.value = 'é'
    input.element.dispatchEvent(new InputEvent('input', { isComposing: true }))
    await input.trigger('compositionend')
    await input.trigger('input')
    expect(wrapper.emitted('update:modelValue')).toEqual([['é']])
  })

  it('renders the required mark in the solid danger color', () => {
    const wrapper = mount(FieldInput, {
      props: {
        name: 'email',
        label: 'Email',
        required: true,
      },
    })

    expect(wrapper.get('label').text()).toContain('*')
    expect(wrapper.get('label [aria-hidden="true"]').text()).toBe('*')
    expect(fieldStyles.raw().required).toMatchObject({ color: 'danger' })
  })

  it.each(textLikeTypes)('renders type="%s" on the native input', (type) => {
    const wrapper = mount(FieldInput, {
      props: {
        name: 'value',
        label: 'Value',
        type,
      },
    })

    expect(wrapper.get('input').attributes('type')).toBe(type)
  })

  it('forwards native input attributes through FieldInput to the input', () => {
    const wrapper = mount(FieldInput, {
      props: {
        name: 'password',
        label: 'Password',
        type: 'password',
        id: 'login-password',
        autocomplete: 'current-password',
        required: true,
      },
      attrs: {
        'autofocus': true,
        'autocapitalize': 'off',
        'spellcheck': 'false',
        'inputmode': 'text',
        'maxlength': '64',
        'data-testid': 'password-input',
      },
    })

    const input = wrapper.get('input')
    expect(input.attributes('type')).toBe('password')
    expect(input.attributes('name')).toBe('password')
    expect(input.attributes('id')).toBe('login-password')
    expect(input.attributes('autocomplete')).toBe('current-password')
    expect(input.attributes('required')).toBeDefined()
    expect(input.attributes('autofocus')).toBeDefined()
    expect(input.attributes('autocapitalize')).toBe('off')
    expect(input.attributes('spellcheck')).toBe('false')
    expect(input.attributes('inputmode')).toBe('text')
    expect(input.attributes('maxlength')).toBe('64')
    expect(input.attributes('data-testid')).toBe('password-input')
  })
})

describe('ControlInput', () => {
  it.each(textLikeTypes)('renders type="%s"', (type) => {
    const wrapper = mount(ControlInput, {
      props: {
        name: 'value',
        type,
      },
    })

    expect(wrapper.get('input').attributes('type')).toBe(type)
  })

  it('falls through native input attributes to the input element', () => {
    const wrapper = mount(ControlInput, {
      props: {
        name: 'website',
        type: 'url',
        autocomplete: 'url',
        required: true,
        placeholder: 'https://example.com',
      },
      attrs: {
        autofocus: true,
        autocapitalize: 'none',
        spellcheck: 'false',
        inputmode: 'url',
      },
    })

    const input = wrapper.get('input')
    expect(input.element.tagName).toBe('INPUT')
    expect(input.attributes('type')).toBe('url')
    expect(input.attributes('name')).toBe('website')
    expect(input.attributes('autocomplete')).toBe('url')
    expect(input.attributes('required')).toBeDefined()
    expect(input.attributes('autofocus')).toBeDefined()
    expect(input.attributes('autocapitalize')).toBe('none')
    expect(input.attributes('spellcheck')).toBe('false')
    expect(input.attributes('inputmode')).toBe('url')
    expect(input.attributes('placeholder')).toBe('https://example.com')
  })
})

describe('Field errors and messages', () => {
  it('links the control to the message and error and marks it invalid', () => {
    const wrapper = mount(FieldInput, {
      props: { name: 'email', label: 'Email', message: 'We never share it', error: 'Required' },
    })

    const input = wrapper.get('input')
    const describedBy = input.attributes('aria-describedby')?.split(' ') ?? []
    const error = wrapper.get('[role="alert"]')

    expect(input.attributes('aria-invalid')).toBe('true')
    expect(input.attributes('class')).toBe(controlStyles({ size: 'md', valid: false }))
    expect(describedBy).toContain(error.attributes('id'))
    expect(error.attributes('aria-live')).toBeUndefined()
    expect(wrapper.text()).toContain('We never share it')
  })

  it('renders the error and message as HTML', () => {
    const wrapper = mount(FieldInput, { props: { name: 'a', error: '<strong>Bad</strong>', message: 'See <a href="#help">help</a>' } })
    expect(wrapper.get('[role="alert"] strong').text()).toBe('Bad')
    expect(wrapper.get('a[href="#help"]').text()).toBe('help')
  })

  it('renders a standalone FieldError as HTML', () => {
    const wrapper = mount(FieldError, { props: { message: '<em>x</em>' } })
    expect(wrapper.find('em').exists()).toBe(true)
  })

  it('updates v-model on textarea input', async () => {
    const wrapper = mount(FieldTextarea, {
      props: { name: 'bio', modelValue: null, required: true, label: 'Bio' },
      attrs: { maxlength: '35', autocomplete: 'off', inputmode: 'text' },
    })
    const textarea = wrapper.get('textarea')
    expect(textarea.attributes()).toMatchObject({ rows: '5', maxlength: '35', autocomplete: 'off', inputmode: 'text', name: 'bio' })
    expect(textarea.element.value).toBe('')
    expect(textarea.element.required).toBe(true)
    expect(wrapper.get('label').attributes('for')).toBe(textarea.element.id)
    await textarea.setValue('Hello')
    expect(wrapper.emitted('update:modelValue')).toEqual([['Hello']])
  })

  it('renders the select trigger with the select control variant', () => {
    const wrapper = mount(FieldSelect, { props: { name: 'team', options: [{ label: 'A', value: 'a' }] } })
    expect(wrapper.get('button').attributes('class')).toBe(controlStyles({ element: 'select', size: 'md', valid: 'none' }))
  })
})

describe('FieldUrl', () => {
  it('normalizes a pasted URL and submits the full value once per name', async () => {
    const form = document.createElement('form')
    const wrapper = mount(FieldUrl, { attachTo: form, props: { name: 'site', label: 'Website', required: true } })
    const input = wrapper.get<HTMLInputElement>('input[type="text"]')
    expect(input.attributes('name')).toBeUndefined()
    expect(input.attributes('inputmode')).toBe('url')
    expect(input.element.required).toBe(true)
    expect(wrapper.get('label').attributes('for')).toBe(input.element.id)
    await input.setValue('  HTTP://example.com/path')
    expect(input.element.value).toBe('example.com/path')
    expect(new FormData(form).getAll('site')).toEqual(['http://example.com/path'])
    const protocol = wrapper.get('button')
    expect(protocol.attributes('type')).toBe('button')
    expect(protocol.text()).toBe('http://')
    await protocol.trigger('click')
    expect(protocol.text()).toBe('https://')
    expect(new FormData(form).getAll('site')).toEqual(['https://example.com/path'])
    expect(wrapper.emitted('update:modelValue')).toEqual([['http://example.com/path'], ['https://example.com/path']])
  })

  it('omits the hidden URL when disabled', () => {
    const form = document.createElement('form')
    const wrapper = mount(FieldUrl, {
      attachTo: form,
      props: { name: 'site', label: 'Website', modelValue: 'example.com', disabled: true },
    })
    expect(new FormData(form).getAll('site')).toEqual([])
    expect(wrapper.get('button').element.disabled).toBe(true)
    expect(wrapper.get('label').attributes('aria-disabled')).toBe('true')
    expect(wrapper.get<HTMLInputElement>('input[type="text"]').element.disabled).toBe(true)
  })
})

describe('FieldCheckbox', () => {
  it('toggles once per label click and validates and submits one native checkbox', async () => {
    const form = document.createElement('form')
    // Explicit label targets resolve through the document in happy-dom.
    document.body.append(form)
    onTestFinished(() => form.remove())
    const wrapper = mount(FieldCheckbox, {
      attachTo: form,
      props: { name: 'terms', label: 'Accept', modelValue: null, required: true },
    })
    const checkbox = wrapper.get('[role="checkbox"]')
    expect(checkbox.attributes('aria-checked')).toBe('false')
    expect(wrapper.findAll('input[required]')).toHaveLength(1)
    expect(form.checkValidity()).toBe(false)
    expect(new FormData(form).has('terms')).toBe(false)

    await wrapper.get('label').trigger('click')
    expect(checkbox.attributes('data-checked')).toBeDefined()
    expect(checkbox.find('.icon-check-bold').exists()).toBe(true)
    expect(form.checkValidity()).toBe(true)
    expect(new FormData(form).getAll('terms')).toEqual(['on'])
    await wrapper.get('label').trigger('click')
    expect(new FormData(form).has('terms')).toBe(false)
    expect(wrapper.emitted('update:modelValue')).toEqual([[true], [false]])
  })
})

const options = [
  { label: 'Apple', value: 'a' },
  { label: 'Banana', value: 'b', disabled: true },
  { label: 'Cherry', value: 'c' },
]

describe('FieldRadioGroup', () => {
  it('selects one radio by label and moves past disabled options with the arrow keys', async () => {
    const wrapper = mount({
      components: { FieldRadioGroup },
      setup: () => ({ options }),
      template: '<form><FieldRadioGroup name="fruit" label="Fruit" :options="options" required /></form>',
    }, { attachTo: document.body })
    const form = wrapper.get('form').element
    const radios = wrapper.findAll<HTMLButtonElement>('[role="radio"]')
    expect(new FormData(form).has('fruit')).toBe(false)
    expect(form.checkValidity()).toBe(false)
    expect(radios[1]!.element.disabled).toBe(true)
    await wrapper.get('[role="radiogroup"] label').trigger('click')
    expect(radios[0]!.attributes('aria-checked')).toBe('true')
    expect(form.checkValidity()).toBe(true)
    expect(new FormData(form).getAll('fruit')).toEqual(['a'])
    radios[0]!.element.focus()
    await radios[0]!.trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(radios[2]!.element)
    expect(radios[2]!.attributes('data-checked')).toBeDefined()
    expect(radios[2]!.find('[data-slot="radio-indicator"]').exists()).toBe(true)
    expect(new FormData(form).getAll('fruit')).toEqual(['c'])
    expect(wrapper.getComponent(FieldRadioGroup).emitted('update:modelValue')).toEqual([['a'], ['c']])
  })

  it('clears on null and never submits a generated key for an unnamed required group', async () => {
    const form = document.createElement('form')
    const wrapper = mount(FieldRadioGroup, {
      attachTo: form,
      props: { label: 'Fruit', options, required: true, modelValue: null },
    })
    expect(form.checkValidity()).toBe(false)
    await wrapper.get('[role="radio"]').trigger('click')
    expect(form.checkValidity()).toBe(true)
    expect([...new FormData(form)]).toEqual([])
    await wrapper.setProps({ modelValue: 'c' })
    await wrapper.setProps({ modelValue: null })
    expect(wrapper.find('[data-checked]').exists()).toBe(false)
    expect(form.checkValidity()).toBe(false)
  })
})

describe('FieldSelect', () => {
  const props = { name: 'fruit', label: 'Fruit', options, placeholder: 'Choose', required: true }

  it('treats null and the empty string as an empty selection and shows the initial label before opening', async () => {
    const form = document.createElement('form')
    const wrapper = mount(FieldSelect, { attachTo: form, props: { ...props, modelValue: 'a' } })
    const trigger = wrapper.get('[role="combobox"]')
    expect(trigger.text()).toBe('Apple')
    expect(form.checkValidity()).toBe(true)
    expect(new FormData(form).getAll('fruit')).toEqual(['a'])
    for (const modelValue of [null, '']) {
      await wrapper.setProps({ modelValue })
      expect(trigger.text()).toBe('Choose')
      expect(trigger.attributes('data-placeholder')).toBeDefined()
      expect(form.checkValidity()).toBe(false)
      expect(new FormData(form).getAll('fruit')).toEqual([''])
    }
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('opens a listbox, ignores disabled items and selects by keyboard without wrapping', async () => {
    const wrapper = mount(FieldSelect, { attachTo: document.body, props })
    const trigger = wrapper.get('[role="combobox"]')
    await trigger.trigger('keydown', { key: 'Home' })
    await flushPromises()
    expect(trigger.attributes('aria-expanded')).toBe('true')
    const list = document.getElementById(trigger.attributes('aria-controls')!)!
    expect(list.getAttribute('role')).toBe('listbox')
    const disabled = list.querySelector<HTMLElement>('[role="option"][data-disabled]')!
    expect(disabled.textContent).toBe('Banana')
    disabled.click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()

    const press = async (key: string) => {
      list.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
      await nextTick()
    }
    await press('End')
    await press('ArrowDown')
    expect(list.querySelector('[data-highlighted]')?.textContent).toBe('Cherry')
    await press('Enter')
    expect(trigger.text()).toBe('Cherry')
    expect(trigger.attributes('aria-expanded')).toBe('false')
    expect(wrapper.emitted('update:modelValue')).toEqual([['c']])
  })

  it('supports typeahead and closes on Escape without changing the selection', async () => {
    const wrapper = mount(FieldSelect, { attachTo: document.body, props })
    const trigger = wrapper.get('[role="combobox"]')
    await trigger.trigger('keydown', { key: 'c' })
    expect(trigger.text()).toBe('Cherry')
    await trigger.trigger('click')
    await flushPromises()
    expect(trigger.attributes('aria-expanded')).toBe('true')
    const list = document.getElementById(trigger.attributes('aria-controls')!)!
    list.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    await flushPromises()
    expect(trigger.attributes('aria-expanded')).toBe('false')
    expect(wrapper.emitted('update:modelValue')).toEqual([['c']])
  })
})
