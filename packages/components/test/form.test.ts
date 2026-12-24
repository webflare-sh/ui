import { afterEach, describe, expect, it } from 'vitest'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import FormPrompt from '../src/components/Form/FormPrompt.vue'
import { useFormData } from '../src/composables/form'

enableAutoUnmount(afterEach)

const props = { action: '/send', name: 'contact', id: 'prompt', ariaLabel: 'Contact us', placeholder: 'Type here' }

describe('FormPrompt', () => {
  it('allows native submission by default and forwards the cancelable event', () => {
    const form = mount(FormPrompt).get('form')
    expect(form.attributes('action')).toBeUndefined()
    expect(form.element.dispatchEvent(new SubmitEvent('submit', { cancelable: true }))).toBe(true)
    const controlled = mount(FormPrompt, {
      props: { onSubmit: event => event.preventDefault() },
    })
    const event = new SubmitEvent('submit', { cancelable: true })
    expect(controlled.get('form').element.dispatchEvent(event)).toBe(false)
    expect(controlled.emitted('submit')?.[0]?.[0]).toBe(event)
  })

  it('submits the native form with an uncontrolled message and resets it', async () => {
    const wrapper = mount(FormPrompt, {
      attachTo: document.body,
      props,
      slots: {
        alert: '<p>Draft</p>',
        parameter: '<input type="hidden" name="topic" value="help">',
        footer: '<button type="submit">Send</button>',
      },
    })
    expect(wrapper.get('p').text()).toBe('Draft')
    const form = wrapper.get('form')
    expect(form.attributes()).toMatchObject({
      'id': 'prompt', 'name': 'contact', 'action': '/send', 'method': 'post', 'aria-label': 'Contact us',
    })
    const textarea = form.get('textarea')
    expect(textarea.attributes()).toMatchObject({ name: 'message', placeholder: 'Type here' })
    await textarea.setValue('Hello')
    await textarea.trigger('keydown', { key: 'Enter', ctrlKey: true })
    expect(wrapper.emitted('submit')).toBeUndefined()
    await wrapper.setProps({ placeholder: 'New hint' })
    form.element.addEventListener('submit', event => event.preventDefault(), { once: true })
    await form.get('button').trigger('click')
    expect(wrapper.emitted('submit')).toEqual([[expect.any(SubmitEvent)]])
    expect(useFormData(form.element).getValues()).toEqual({ message: 'Hello', topic: 'help' })
    form.element.reset()
    expect(textarea.element.value).toBe('')
  })

  it('honors native validation in the replacement textarea slot', async () => {
    const wrapper = mount(FormPrompt, {
      attachTo: document.body,
      props: { ...props, method: 'get' },
      slots: { textarea: '<textarea name="custom" required />', footer: '<button type="submit">Send</button>' },
    })
    const form = wrapper.get('form')
    expect(form.attributes('method')).toBe('get')
    await form.get('button').trigger('click')
    expect(wrapper.emitted('submit')).toBeUndefined()
    await form.get('textarea').setValue('Valid')
    form.element.addEventListener('submit', event => event.preventDefault(), { once: true })
    await form.get('button').trigger('click')
    expect(wrapper.emitted('submit')).toEqual([[expect.any(SubmitEvent)]])
    expect(useFormData(form.element).getValues()).toEqual({ custom: 'Valid' })
  })
})
