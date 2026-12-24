import { afterEach, describe, it, expect } from 'vitest'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import ProgressRoot from '../src/components/Progress/ProgressRoot.vue'

enableAutoUnmount(afterEach)

describe('ProgressRoot', () => {
  it('uses the SDK fill precision and rounds the visible percentage and default name', async () => {
    const wrapper = mount(ProgressRoot, { props: { value: 2, max: 3, showValue: true } })
    const bar = wrapper.get<HTMLElement>('[role="progressbar"]')
    expect(bar.attributes()).toMatchObject({
      'aria-valuemin': '0',
      'aria-valuemax': '3',
      'aria-valuenow': '2',
      'aria-valuetext': '67%',
      'aria-label': '67%',
      'data-progressing': '',
    })
    expect(bar.element.style.getPropertyValue('--progress-value')).toBe('66.6667%')
    const indicator = bar.get<HTMLElement>('[data-slot="progress-indicator"]')
    expect(indicator.element.style.width).toBe('66.6667%')
    expect(bar.get('[data-slot="progress-value"][aria-hidden="true"]').text()).toBe('67%')
    await wrapper.setProps({ value: 3 })
    expect(bar.attributes('data-complete')).toBe('')
    expect(indicator.element.style.width).toBe('100%')
    expect(bar.text()).toBe('100%')
  })

  it('leaves the indeterminate width to Panda and omits the current value', () => {
    const wrapper = mount(ProgressRoot)
    const bar = wrapper.get('[role="progressbar"][data-indeterminate]')
    expect(bar.attributes('aria-label')).toBe('Progress')
    expect(bar.attributes('aria-valuenow')).toBeUndefined()
    expect(bar.attributes('aria-valuetext')).toBeUndefined()
    expect(bar.attributes('style')).toBeUndefined()
    expect(bar.find('[data-slot="progress-value"]').exists()).toBe(false)
    const indicator = bar.get('[data-slot="progress-indicator"][data-indeterminate]')
    expect(indicator.attributes('style')).toBeUndefined()
    expect(indicator.attributes('class')).toContain('w_40%')
  })

  it.each([[-10, 0], [150, 100]])('clamps %i to %i for both the fill and ARIA', (value, expected) => {
    const wrapper = mount(ProgressRoot, { props: { value, showValue: true } })
    expect(wrapper.attributes('aria-valuenow')).toBe(String(expected))
    expect(wrapper.text()).toBe(`${expected}%`)
    expect(wrapper.get<HTMLElement>('[data-slot="progress-indicator"]').element.style.width).toBe(`${expected}%`)
  })

  it('keeps the accessible name, value text and both slot payloads separate', async () => {
    const wrapper = mount(ProgressRoot, {
      props: {
        value: 5,
        max: 12,
        showValue: true,
        getValueLabel: () => 'Files copied',
        getValueText: (value, max) => value === null ? 'Starting' : `${value} of ${max} files`,
      },
      slots: {
        default: ({ value, max, percentage }) => `${value}/${max} (${percentage}%)`,
        value: ({ value, max, percentage }) => `${percentage}% · ${value}/${max}`,
      },
    })
    expect(wrapper.attributes('aria-label')).toBe('Files copied')
    expect(wrapper.attributes('aria-valuetext')).toBe('5 of 12 files')
    expect(wrapper.get('[data-slot="progress-track"]').text()).toBe('5/12 (42%)')
    expect(wrapper.get('[data-slot="progress-value"]').text()).toBe('42% · 5/12')
    await wrapper.setProps({ value: 120, max: -2 })
    expect(wrapper.get('[data-slot="progress-track"]').text()).toBe('100/100 (100%)')
    expect(wrapper.get('[data-slot="progress-value"]').text()).toBe('100% · 100/100')
    await wrapper.setProps({ value: null })
    expect(wrapper.get('[data-slot="progress-track"]').text()).toBe('null/100 (0%)')
    expect(wrapper.get('[data-slot="progress-value"]').text()).toBe('0% · null/100')
    expect(wrapper.attributes('aria-valuetext')).toBe('Starting')
    expect(wrapper.attributes('aria-valuenow')).toBeUndefined()
  })

  it.each([
    ['sm', 'success', '3px', 'success.subtle'],
    ['md', 'info', '6px', 'info.subtle'],
    ['lg', 'danger', '12px', 'danger.subtle'],
  ] as const)('styles %s and %s and forwards wrapper classes', (size, color, height, token) => {
    const wrapper = mount(ProgressRoot, { props: { size, color, class: 'upload' } })
    expect(wrapper.classes()).toContain('upload')
    expect(wrapper.get('[data-slot="progress-track"]').classes()).toContain(`h_${height}`)
    expect(wrapper.get('[data-slot="progress-indicator"]').classes()).toContain(`bg-c_${token}`)
  })
})
