import { afterEach, onTestFinished, describe, expect, it, vi } from 'vitest'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import FieldSwitch from '../src/components/Field/FieldSwitch.vue'
import SwitchRoot from '../src/components/Switch/SwitchRoot.vue'

enableAutoUnmount(afterEach)

describe('Switch', () => {
  it('starts off without a label and applies overrides to all four parts', async () => {
    const wrapper = mount(SwitchRoot, {
      props: {
        id: 'updates',
        size: 'sm',
        css: {
          root: { color: 'neutral' },
          track: { bgColor: 'red.100' },
          thumb: { bgColor: 'red.500' },
          label: { color: 'green.500' },
        },
      },
    })
    expect(wrapper.element.tagName).toBe('DIV')
    expect(wrapper.classes()).toContain('c_neutral')
    expect(wrapper.get('#updates').attributes('aria-checked')).toBe('false')
    await wrapper.setProps({ label: 'Updates', modelValue: true })
    expect(wrapper.element.tagName).toBe('LABEL')
    const track = wrapper.get('button[role="switch"][data-checked]')
    expect(track.classes()).toEqual(expect.arrayContaining(['w_32px', 'bg-c_red.100']))
    expect(track.get('[data-slot="switch-thumb"][data-checked]').classes()).toContain('bg-c_red.500')
    expect(wrapper.get('.c_green\\.500').text()).toBe('Updates')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('toggles a nullable FieldSwitch by label, submits once and preserves Field validity', async () => {
    const form = document.createElement('form')
    // Explicit label targets resolve through the document in happy-dom.
    document.body.append(form)
    onTestFinished(() => form.remove())
    const wrapper = mount(FieldSwitch, {
      attachTo: form,
      props: {
        id: 'alerts', name: 'alerts', label: 'Alerts', required: true,
        modelValue: null, error: 'Required', message: 'Daily alerts',
      },
    })
    const track = wrapper.get('#alerts')
    expect(track.attributes()).toMatchObject({
      'aria-checked': 'false',
      'aria-invalid': 'true',
      'data-invalid': '',
      'aria-describedby': 'alerts-error alerts-message',
    })
    expect(new FormData(form).has('alerts')).toBe(false)
    expect(form.checkValidity()).toBe(false)
    await wrapper.get('label').trigger('click')
    expect(form.checkValidity()).toBe(true)
    expect(new FormData(form).getAll('alerts')).toEqual(['on'])
    await wrapper.setProps({ error: null })
    expect(track.attributes('data-invalid')).toBeUndefined()
    expect(track.attributes('aria-describedby')).toBe('alerts-message')
    await track.trigger('click')
    expect(new FormData(form).has('alerts')).toBe(false)
    expect(wrapper.emitted('update:modelValue')).toEqual([[true], [false]])
  })

  it('allows native Space activation and submits on Enter without toggling', async () => {
    const submit = vi.fn((event: Event) => event.preventDefault())
    const wrapper = mount({
      components: { SwitchRoot },
      setup: () => ({ submit }),
      template: '<form @submit="submit"><SwitchRoot label="Alerts" name="alerts" /><button type="submit">Send</button></form>',
    }, { attachTo: document.body })
    const track = wrapper.get<HTMLButtonElement>('[role="switch"]')
    track.element.focus()
    // happy-dom leaves the default Space click on a native button to the test.
    for (const type of ['keydown', 'keyup']) {
      const event = new KeyboardEvent(type, { key: ' ', bubbles: true, cancelable: true })
      expect(track.element.dispatchEvent(event)).toBe(true)
    }
    await track.trigger('click')
    expect(track.attributes('aria-checked')).toBe('true')
    expect(submit).not.toHaveBeenCalled()
    await track.trigger('keydown', { key: 'Enter' })
    expect(submit).toHaveBeenCalledOnce()
    expect(track.attributes('aria-checked')).toBe('true')
    expect(wrapper.getComponent(SwitchRoot).emitted('update:modelValue')).toEqual([[true]])
  })
})
