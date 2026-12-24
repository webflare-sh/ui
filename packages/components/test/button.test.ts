import { describe, it, expect, vi } from 'vitest'
import { nextTick } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import Button from '../src/components/Button/Button.vue'
import { buttonStyles } from '../src/components/Button/styles'

describe('Button', () => {
  it('renders the label', () => {
    const wrapper = mount(Button, {
      props: { label: 'Publish' },
    })

    expect(wrapper.get('.btn-label').text()).toBe('Publish')
    expect(wrapper.element.tagName).toBe('BUTTON')
  })

  it('switches between a native anchor and button as href changes', async () => {
    const wrapper = mount(Button, {
      props: {
        label: 'Docs',
        href: 'https://example.com',
      },
    })

    expect(wrapper.element.tagName).toBe('A')
    expect(wrapper.attributes('href')).toBe('https://example.com')

    await wrapper.setProps({ href: null, type: 'reset', disabled: true })
    expect(wrapper.element.tagName).toBe('BUTTON')
    expect(wrapper.attributes('type')).toBe('reset')
    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.attributes('href')).toBeUndefined()
  })

  it('inherits the parent font and stays shrink-wrapped by default', () => {
    const styles = buttonStyles.raw({ fullWidth: false })
    expect(styles).toMatchObject({ fontFamily: 'inherit' })
    expect(styles).not.toMatchObject({ width: '100%' })

    const wrapper = mount(Button, { props: { label: 'Publish' } })
    expect(wrapper.classes()).not.toContain('w_100%')
  })

  it('stretches when fullWidth is set', () => {
    expect(buttonStyles.raw({ fullWidth: true })).toMatchObject({
      width: '100%',
      boxSizing: 'border-box',
    })

    const stretched = mount(Button, { props: { label: 'Publish', fullWidth: true } })
    expect(stretched.classes()).toContain('w_100%')
  })

  it('renders the label as HTML and keeps the title plain', () => {
    const wrapper = mount(Button, { props: { label: 'Save <b>now</b>' } })
    expect(wrapper.get('.btn-label b').text()).toBe('now')
    expect(wrapper.attributes('title')).toBe('Save now')
  })

  it('defaults to type="button" and honors type', () => {
    expect(mount(Button, { props: { label: 'A' } }).attributes('type')).toBe('button')
    expect(mount(Button, { props: { label: 'A', type: 'submit' } }).attributes('type')).toBe('submit')
  })

  it('opens external links in a new tab safely', async () => {
    const wrapper = mount(Button, { props: { label: 'Docs', href: 'https://example.com', external: true } })
    await nextTick()
    expect(wrapper.attributes('href')).toBe('https://example.com')
    expect(wrapper.attributes('type')).toBeUndefined()
    expect(wrapper.attributes('target')).toBe('_blank')
    expect(wrapper.attributes('rel')).toBe('noopener noreferrer')
  })

  it('disables a link by dropping href and exposing aria-disabled', async () => {
    const onClick = vi.fn()
    const wrapper = mount(Button, {
      props: { label: 'Docs', href: '#docs', disabled: true },
      attrs: { onClick },
    })
    await nextTick()

    expect(wrapper.element.tagName).toBe('A')
    expect(wrapper.attributes('href')).toBeUndefined()
    expect(wrapper.attributes('aria-disabled')).toBe('true')
    expect(wrapper.attributes('role')).toBe('link')
    expect(wrapper.attributes('disabled')).toBeUndefined()
    expect(wrapper.attributes('type')).toBeUndefined()
    await wrapper.trigger('click')
    expect(onClick).not.toHaveBeenCalled()

    await wrapper.setProps({ disabled: false })
    expect(wrapper.attributes('href')).toBe('#docs')
    expect(wrapper.attributes('aria-disabled')).toBeUndefined()
    expect(wrapper.attributes('role')).toBeUndefined()
    await wrapper.trigger('click')
    expect(onClick).toHaveBeenCalledOnce()
  })

  it.each([null, '#docs'])('forwards attributes and blocks repeated clicks until the action settles (href=%s)', async (href) => {
    const { promise, resolve } = Promise.withResolvers<string>()
    const onClick = vi.fn(() => promise)
    const wrapper = mount(Button, {
      props: { label: 'Save', icon: 'check', href },
      attrs: { 'class': 'custom', 'aria-label': 'Save draft', onClick },
    })

    expect(wrapper.element.tagName).toBe(href ? 'A' : 'BUTTON')
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['btn', 'custom']))
    expect(wrapper.get('.btn-icon').classes()).toContain('icon-check')
    expect(wrapper.get('.btn-label').text()).toBe('Save')
    expect(wrapper.attributes('aria-label')).toBe('Save draft')
    await wrapper.trigger('click')
    expect(onClick).toHaveBeenCalledWith(expect.any(MouseEvent), expect.objectContaining({ source: expect.any(String) }))
    expect(wrapper.attributes('data-pending')).toBeDefined()
    expect(wrapper.attributes('aria-busy')).toBe('true')
    expect(wrapper.attributes('aria-disabled')).toBe('true')
    await wrapper.trigger('click')
    expect(onClick).toHaveBeenCalledOnce()

    resolve('saved')
    await flushPromises()
    expect(wrapper.attributes('data-pending')).toBeUndefined()
    expect(wrapper.attributes('aria-busy')).toBeUndefined()
    expect(wrapper.attributes('aria-disabled')).toBeUndefined()
    await wrapper.trigger('click')
    expect(onClick).toHaveBeenCalledTimes(2)
  })

  it('merges css overrides into the component styles', () => {
    const plain = mount(Button, { props: { label: 'A', color: 'primary' } })
    expect(plain.classes()).toContain('bg-c_primary')

    // Same property: the override replaces the class instead of adding a
    // second one whose win would depend on stylesheet order.
    const wrapper = mount(Button, { props: { label: 'A', color: 'primary', css: { root: { backgroundColor: 'danger', marginTop: '4px' } } } })
    expect(wrapper.classes()).toContain('bg-c_danger')
    expect(wrapper.classes()).not.toContain('bg-c_primary')
    expect(wrapper.classes()).toContain('mt_4px')
    expect(wrapper.classes()).toContain('btn')
  })
})
