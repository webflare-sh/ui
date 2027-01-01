import { afterEach, expect, it } from 'vitest'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { token } from 'styled-system/tokens'
import { ListRoot } from '../src/components/List'
import { listStyles } from '../src/components/List/styles'
import PricingCardBody from '../src/components/PricingCard/PricingCardBody.vue'

enableAutoUnmount(afterEach)

it('uses a 12px icon inside the default medium marker', () => {
  expect(listStyles.raw().marker).toMatchObject({
    'width': 'icon.md',
    'height': 'icon.md',
    '& .icon': { fontSize: 'xs' },
  })
  expect(token('fontSizes.xs')).toBe('12px')
})

it('shows a caret for the default state unless the item disables its icon', async () => {
  const list = mount(ListRoot, {
    props: {
      items: [
        { content: 'Inherited' },
        { content: 'Default', state: 'default' },
        { content: 'Hidden', icon: false },
      ],
    },
  })
  expect(list.findAll('.icon-caret-right-bold')).toHaveLength(2)
  expect(list.find('li:last-child .icon').exists()).toBe(false)

  await list.setProps({ state: 'success' })
  expect(list.get('li:first-child .icon').classes()).toContain('icon-check-bold')
  expect(list.get('li:nth-child(2) .icon').classes()).toContain('icon-caret-right-bold')
  expect(list.find('li:last-child .icon').exists()).toBe(false)
})

it('keeps item overrides independent when inherited List variants change', async () => {
  const list = mount(ListRoot, {
    props: {
      size: 'sm',
      state: 'success',
      items: [
        { content: 'Inherited' },
        { content: 'Explicit', size: 'sm', state: 'success' },
        { content: 'Custom', css: { marker: { bg: 'primary' } } },
      ],
    },
  })
  expect(list.findAll('li.fs_sm')).toHaveLength(3)
  expect(list.findAll('.icon-check-bold')).toHaveLength(3)
  expect(list.findAll('.bg_primary')).toHaveLength(1)

  await list.setProps({ size: 'lg', state: 'danger' })
  expect(list.findAll('li.fs_lg')).toHaveLength(2)
  expect(list.get('li.fs_sm').text()).toBe('Explicit')
  expect(list.find('li.fs_sm .icon-check-bold').exists()).toBe(true)
  expect(list.findAll('.icon-x-bold')).toHaveLength(2)
  expect(list.findAll('.bg_primary')).toHaveLength(1)
})

it('updates all feature overrides on a standalone PricingCardBody', async () => {
  const body = mount(PricingCardBody, {
    props: { features: ['First', 'Second'], css: { feature: { color: 'primary' } } },
  })
  expect(body.findAll('li.c_primary')).toHaveLength(2)
  await body.setProps({ css: { featureIcon: { color: 'danger' } } })
  expect(body.findAll('li.c_primary')).toHaveLength(0)
  expect(body.findAll('li > .c_danger')).toHaveLength(2)
})
