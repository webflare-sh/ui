import { defineComponent, h, ref } from 'vue'
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { FieldCheckbox, FieldInput, FieldRadioGroup, FieldSelect, FieldSwitch, FieldTextarea, FieldUrl } from '../src/components/Field'
import { joinUrl, parseUrlValue, sanitizeHostPathInput } from '../src/internal/controls/urlUtils'
import { useFormData } from '../src/composables/form'

describe('URL utilities', () => {
  it.each([
    ['https://example.com/a', 'https', 'example.com/a'],
    ['HTTP://example.com', 'http', 'example.com'],
    ['//example.com', 'https', 'example.com'],
    ['example.com', 'https', 'example.com'],
    ['  https://example.com  ', 'https', 'example.com'],
    ['', 'https', ''],
    [null, 'https', ''],
  ] as const)('parses %j', (value, protocol, hostPath) => {
    expect(parseUrlValue(value)).toEqual({ protocol, hostPath })
  })

  it('uses the default protocol when the value has none', () => {
    expect(parseUrlValue('example.com', 'http')).toEqual({ protocol: 'http', hostPath: 'example.com' })
  })

  it('strips a pasted scheme and reports it', () => {
    expect(sanitizeHostPathInput('  http://example.com')).toEqual({ protocol: 'http', hostPath: 'example.com' })
    expect(sanitizeHostPathInput('//example.com')).toEqual({ hostPath: 'example.com' })
  })

  it('leaves input without a scheme untouched, including whitespace', () => {
    expect(sanitizeHostPathInput(' example.com')).toEqual({ hostPath: ' example.com' })
  })

  it('joins protocol and host, and returns empty for an empty host', () => {
    expect(joinUrl('https', ' example.com ')).toBe('https://example.com')
    expect(joinUrl('https', '   ')).toBe('')
  })
})

describe('useFormData', () => {
  function mountForm() {
    let api!: ReturnType<typeof useFormData>
    const Form = defineComponent({
      setup() {
        const form = ref<HTMLFormElement | null>(null)
        // Called in setup, before the form exists: must still work later.
        api = useFormData(form)
        return () => h('form', { ref: form }, [h('input', { name: 'email', value: 'a@b.c' })])
      },
    })
    const wrapper = mount(Form, { attachTo: document.body })
    return { wrapper, api: () => api }
  }

  it('reads the form current values at call time', () => {
    const { wrapper, api } = mountForm()

    expect(api().getValues()).toEqual({ email: 'a@b.c' })

    wrapper.get('input').element.value = 'changed@b.c'
    expect(api().getValues()).toEqual({ email: 'changed@b.c' })
    expect(api().getFormData()?.get('email')).toBe('changed@b.c')

    wrapper.unmount()
  })

  it('reads named Field values once and restores controlled choices after reset', async () => {
    const options = [{ label: 'One', value: 'one' }, { label: 'Two', value: 'two' }]
    const wrapper = mount({
      render: () => h('form', [
        h(FieldInput, { name: 'title' }),
        h(FieldTextarea, { name: 'notes' }),
        h(FieldUrl, { name: 'site', modelValue: 'example.com' }),
        h(FieldCheckbox, { name: 'terms', label: 'Terms' }),
        h(FieldSwitch, { name: 'alerts', label: 'Alerts' }),
        h(FieldRadioGroup, { name: 'count', label: 'Count', options }),
        h(FieldSelect, { name: 'topic', label: 'Topic', options }),
        h(FieldCheckbox, { modelValue: true }),
        h(FieldSwitch, { modelValue: true }),
        h(FieldSelect, { modelValue: 'one', label: 'Extra', options }),
      ]),
    }, { attachTo: document.body })
    const form = wrapper.get('form').element
    const api = useFormData(form)
    expect(api.getValues()).toEqual({ title: '', notes: '', site: 'https://example.com', topic: '' })
    await wrapper.get('input[name="title"]').setValue('Draft')
    await wrapper.get('textarea[name="notes"]').setValue('More')
    await wrapper.get('[role="checkbox"]').trigger('click')
    await wrapper.get('[role="switch"]').trigger('click')
    await wrapper.get('[role="radio"]').trigger('click')
    await wrapper.get('[role="combobox"]').trigger('keydown', { key: 't' })
    const values = {
      title: 'Draft', notes: 'More', site: 'https://example.com', terms: 'on', alerts: 'on', count: 'one', topic: 'two',
    }
    expect(api.getValues()).toEqual(values)
    expect([...api.getFormData()!]).toHaveLength(Object.keys(values).length)
    form.reset()
    // The textarea resets to its native default text. The SDK resyncs the hidden choices afterward.
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(api.getValues()).toEqual({ ...values, notes: '' })
    wrapper.unmount()
  })

  it('disables the submitted controls as well as the visible choices', () => {
    const options = [{ label: 'One', value: 'one' }]
    const wrapper = mount({
      render: () => h('form', [
        h(FieldCheckbox, { name: 'terms', modelValue: true, disabled: true }),
        h(FieldSwitch, { name: 'alerts', modelValue: true, disabled: true }),
        h(FieldRadioGroup, { name: 'count', modelValue: 'one', options, disabled: true }),
        h(FieldSelect, { name: 'topic', modelValue: 'one', options, disabled: true }),
      ]),
    })
    expect(wrapper.findAll('button:disabled')).toHaveLength(4)
    expect(wrapper.findAll('input:disabled, textarea:disabled')).toHaveLength(4)
    const data = useFormData(wrapper.get('form').element).getFormData()!
    // happy-dom includes disabled textareas in FormData, so check that element above.
    for (const name of ['terms', 'alerts', 'count']) expect(data.has(name)).toBe(false)
    wrapper.unmount()
  })

  it('accepts a plain element and returns null without one', () => {
    const form = document.createElement('form')
    form.innerHTML = '<input name="q" value="first"><input name="q" value="x">'
    expect(useFormData(form).getFormData()?.getAll('q')).toEqual(['first', 'x'])
    expect(useFormData(form).getValues()).toEqual({ q: 'x' })
    expect(useFormData(null).getValues()).toBeNull()
    expect(useFormData(() => undefined).getFormData()).toBeNull()
  })
})
