import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AlertRoot from '../src/components/Alert/AlertRoot.vue'

const messages = [{ title: 'Saved', description: 'The draft is stored.' }]

describe('AlertRoot', () => {
  it('applies the radius and lets the parent handle dismissal', async () => {
    const wrapper = mount(AlertRoot, { props: { messages, dismissible: true, borderRadius: 'xl' } })
    expect(wrapper.classes()).toContain('bdr_2xl')
    expect(wrapper.get('button').attributes('aria-label')).toBe('Dismiss alert')
    await wrapper.setProps({ dismissLabel: 'Hide notice' })
    await wrapper.get('button[aria-label="Hide notice"]').trigger('click')
    expect(wrapper.emitted('dismiss')).toEqual([[]])
    expect(wrapper.text()).toContain('Saved')
  })

  it('renders trusted messages or scoped slots with escaped text', () => {
    const props = { messages: [{ title: '<b>Title</b>', description: '<i>Details</i>' }] }
    const alert = mount(AlertRoot, { props })
    expect(alert.get('b').text()).toBe('Title')
    expect(alert.get('i').text()).toBe('Details')
    const custom = mount(AlertRoot, {
      props,
      slots: {
        title: '<template #title="{ message }">{{ message.title }}</template>',
        description: '<template #description="{ message, index }">{{ index }} {{ message.description }}</template>',
      },
    })
    expect(custom.text()).toContain('<b>Title</b>')
    expect(custom.text()).toContain('0 <i>Details</i>')
  })

  it('renders the default variant icon', () => {
    const wrapper = mount(AlertRoot, {
      props: { messages },
    })

    expect(wrapper.get('.icon-info-bold').exists()).toBe(true)
    expect(wrapper.text()).toContain('The draft is stored.')
  })

  it('replaces the default icon when the icon slot is provided', () => {
    const wrapper = mount(AlertRoot, {
      props: { variant: 'success', messages },
      slots: {
        icon: '<span class="custom-icon">ok</span>',
      },
    })

    expect(wrapper.find('.custom-icon').exists()).toBe(true)
    expect(wrapper.find('.icon-check-circle-bold').exists()).toBe(false)
  })

  it('omits the icon and its slot when hideIcon is set', () => {
    const wrapper = mount(AlertRoot, {
      props: { hideIcon: true, messages },
      slots: {
        icon: '<span class="custom-icon">ok</span>',
      },
    })

    expect(wrapper.find('.icon').exists()).toBe(false)
    expect(wrapper.find('.custom-icon').exists()).toBe(false)
    expect(wrapper.text()).toContain('Saved')
    expect(wrapper.text()).toContain('The draft is stored.')
  })
})
