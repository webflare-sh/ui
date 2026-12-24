import { afterEach, describe, expect, it } from 'vitest'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { h } from 'vue'
import {
  BadgeRoot, Button, CardHeader, FieldCheckbox, FieldError, FieldInput, FieldLabel, FieldMessage,
  FieldRadioGroup, FieldSelect, FieldSwitch, FlyoutRoot, HeroLead, ListItem, ListRoot,
  PricingCardBadge, PricingCardBody, PricingCardHeader, PricingCardPricing, PricingCardRoot, SwitchRoot,
} from '../src/vue-components'

enableAutoUnmount(afterEach)

const html = '<b>Content</b>'
const escaped = () => h('i', html)

describe('trusted content and slot alternatives', () => {
  it('replaces the Button label while keeping the icon and plain tooltip', () => {
    const button = mount(Button, {
      props: { label: html, icon: 'check-bold', href: '#read' },
      slots: { default: escaped },
    })
    expect(button.get('a').attributes('title')).toBe('Content')
    expect(button.find('.icon-check-bold').exists()).toBe(true)
    expect(button.text()).toBe(html)
    expect(button.find('b').exists()).toBe(false)
  })

  it('renders trusted Badge and Flyout labels or their slots', () => {
    expect(mount(BadgeRoot, { props: { label: html } }).get('b').text()).toBe('Content')
    expect(mount(BadgeRoot, { slots: { label: escaped } }).text()).toBe(html)
    const trigger = mount(FlyoutRoot, { props: { label: html }, slots: { 'trigger-label': escaped } }).get('button')
    expect(trigger.text()).toBe(html)
    expect(trigger.attributes('aria-label')).toBeUndefined()
  })

  it('applies the same contract to Card and Hero headings and supporting content', () => {
    expect(mount(CardHeader, { slots: { title: escaped, subtitle: escaped } }).text()).toBe(html.repeat(2))
    expect(mount(HeroLead, {
      slots: { before: 'A', headline: escaped, description: escaped, after: 'Z' },
    }).text()).toBe('A' + html.repeat(2) + 'Z')
  })

  it('renders PricingCard data as HTML and lets slots replace every part', () => {
    const card = mount(PricingCardRoot, {
      props: { title: html, subtitle: html, price: html, features: [html] },
      slots: {
        default: () => [
          h(PricingCardHeader), h(PricingCardPricing), h(PricingCardBody), h(PricingCardBadge, { label: html }),
        ],
      },
    })
    expect(card.findAll('b')).toHaveLength(5)
    expect(mount(PricingCardHeader, {
      slots: { before: 'A', title: escaped, subtitle: escaped, after: 'Z' },
    }).text()).toBe('A' + html.repeat(2) + 'Z')
    expect(mount(PricingCardBadge, { slots: { default: escaped } }).text()).toBe(html)
    expect(mount(PricingCardPricing, { slots: { price: escaped } }).text()).toBe(html)
    expect(mount(PricingCardBody, { slots: { default: escaped } }).text()).toBe(html)
  })

  it('uses the same icons for standalone and data-driven list items', () => {
    const props = { state: 'success', content: html } as const
    for (const wrapper of [mount(ListItem, { props }), mount(ListRoot, { props: { items: [props] } })]) {
      expect(wrapper.find('.icon-check-bold').exists()).toBe(true)
      expect(wrapper.get('b').text()).toBe('Content')
    }
    const item = mount(ListItem, { props: { ...props, icon: false }, slots: { default: escaped } })
    expect(item.find('.icon').exists()).toBe(false)
    expect(item.text()).toBe(html)
    expect(mount(ListItem, { props: { icon: 'x-bold' } }).find('.icon-x-bold').exists()).toBe(true)
  })

  it('keeps label and feedback links for slot-only fields', () => {
    const field = mount(FieldInput, { props: { label: html, message: html, error: html } })
    expect(field.findAll('b')).toHaveLength(3)
    const custom = mount(FieldInput, {
      props: { id: 'name' },
      slots: { label: escaped, message: escaped, error: escaped },
    })
    expect(custom.get('label[for="name"]').text()).toBe(html)
    expect(custom.get('input').attributes('aria-describedby')).toBe('name-error name-message')
    expect(custom.get('input').attributes('aria-invalid')).toBe('true')
    expect(custom.get('#name-message').text()).toBe(html)
    expect(custom.get('#name-error[role="alert"]').text()).toBe(html)
    for (const part of [FieldLabel, FieldError, FieldMessage]) {
      expect(mount(part, { slots: { default: escaped } }).text()).toBe(html)
    }
  })

  it('updates validity and feedback links when a conditional error slot disappears', async () => {
    const wrapper = mount({
      components: { FieldInput },
      props: { invalid: Boolean },
      template: '<FieldInput id="name"><template v-if="invalid" #error>Required</template></FieldInput>',
    }, { props: { invalid: true } })
    const input = wrapper.get('input')
    expect(input.attributes('aria-describedby')).toBe('name-error')
    await wrapper.setProps({ invalid: false })
    expect(input.attributes('aria-invalid')).toBe('false')
    expect(input.attributes('aria-describedby')).toBeUndefined()
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
  })

  it('supports inline labels for standalone and composed controls', () => {
    for (const part of [SwitchRoot, FieldSwitch, FieldCheckbox]) {
      expect(mount(part, { props: { label: html } }).get('b').text()).toBe('Content')
      expect(mount(part, { slots: { label: escaped } }).get('label').text()).toBe(html)
    }
  })

  it('renders choice labels as content and keeps placeholders plain', () => {
    const props = { options: [{ label: html, value: 'one' }], modelValue: 'one' }
    for (const part of [FieldSelect, FieldRadioGroup]) {
      expect(mount(part, { props }).get('b').text()).toBe('Content')
      const custom = mount(part, {
        props,
        slots: { label: 'Topic', option: '<template #option="{ option }"><i>{{ option.label }}</i></template>' },
      })
      expect(custom.get('i').text()).toBe(html)
      expect(custom.get('[aria-labelledby]').attributes('aria-labelledby')).toBe(custom.get('label').attributes('id'))
    }
    const select = mount(FieldSelect, { props: { placeholder: html } })
    expect(select.get('button').text()).toBe(html)
    expect(select.find('b').exists()).toBe(false)
  })
})
