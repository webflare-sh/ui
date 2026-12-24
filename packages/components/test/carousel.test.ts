import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { defineComponent, h, shallowRef } from 'vue'
import { CarouselIndicators, CarouselItem, CarouselNavigation, CarouselPlayToggle, CarouselRoot } from '../src/components/Carousel'
import { useCarousel } from '../src/composables/carousel'

enableAutoUnmount(afterEach)

beforeEach(() => {
  // Let the SDK settle immediately without an animation clock.
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: query === '(prefers-reduced-motion: reduce)' }))
})
afterEach(() => vi.unstubAllGlobals())

const viewport = '[data-slot="carousel-viewport"]'
const previous = '[data-slot="carousel-previous"]'
const next = '[data-slot="carousel-next"]'
const toggle = '[data-slot="carousel-play-toggle"]'

// Supply the box measurements missing from happy-dom before the SDK measures.
function layout(element: Element, width = 100) {
  const slides = element.querySelectorAll('[data-slot="carousel-item"]')
  Object.defineProperties(element, {
    clientWidth: { value: width },
    scrollWidth: { value: slides.length * 116 - 16 },
  })
  slides.forEach((slide, index) => {
    Object.defineProperties(slide, {
      offsetLeft: { value: index * 116 },
      offsetWidth: { value: 100 },
    })
  })
}

const slides = () => ['One', 'Two', 'Three', 'Four'].map(text => h(CarouselItem, { key: text }, () => text))

async function renderCarousel(props: InstanceType<typeof CarouselRoot>['$props'] = {}, width = 100) {
  const wrapper = mount(CarouselRoot, {
    attachTo: document.body,
    attrs: { 'aria-label': 'Latest articles' },
    props,
    slots: {
      default: slides,
      before: () => h(CarouselPlayToggle),
      after: () => [
        h(CarouselNavigation, { prevLabel: '<b>Back</b>' }, { 'action-next': () => 'Forward' }),
        h(CarouselIndicators),
      ],
    },
  })
  layout(wrapper.get(viewport).element, width)
  await flushPromises()
  return wrapper
}

describe('Carousel', () => {
  it('labels slides, keeps off-screen items inert and leaves wheel input to the browser', async () => {
    const wrapper = await renderCarousel()
    expect(wrapper.attributes('role')).toBe('region')
    expect(wrapper.attributes('aria-label')).toBe('Latest articles')
    const items = wrapper.findAll('[role="group"][aria-roledescription="slide"]')
    expect(items).toHaveLength(4)
    expect(items[0]!.attributes('aria-label')).toBe('1 of 4')
    expect(items[0]!.attributes('data-in-view')).toBe('')
    expect(items[1]!.attributes('inert')).toBe('')
    expect(items[1]!.attributes('aria-hidden')).toBe('true')
    expect(wrapper.get(previous).get('b').text()).toBe('Back')
    expect(wrapper.get(previous).attributes('aria-label')).toBe('Back')
    expect(wrapper.get(next).text()).toBe('Forward')
    const event = new WheelEvent('wheel', { deltaY: 100, cancelable: true })
    wrapper.get(viewport).element.dispatchEvent(event)
    expect(event.defaultPrevented).toBe(false)
  })

  it('advances with the buttons, viewport keys and dots and disables both ends', async () => {
    const wrapper = await renderCarousel()
    expect(wrapper.get(previous).attributes('aria-disabled')).toBe('true')
    await wrapper.get(previous).trigger('click')
    expect(wrapper.emitted('update:page')).toBeUndefined()
    await wrapper.get(next).trigger('click')
    expect(wrapper.get('[data-active]').text()).toBe('Two')
    expect(wrapper.emitted('page-change')?.[0]).toMatchObject([2, { reason: 'next-press' }])
    expect(wrapper.emitted('page-change-complete')?.[0]).toEqual([2])
    await wrapper.get(previous).trigger('click')
    expect(wrapper.get('[data-active]').text()).toBe('One')
    await wrapper.get(viewport).trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.get('[aria-selected="true"]').attributes('aria-label')).toBe('Page 2')
    await wrapper.get('[aria-label="Page 4"]').trigger('click')
    expect(wrapper.get(next).attributes('aria-disabled')).toBe('true')
    expect(wrapper.get('[data-selected]').attributes('aria-controls')).toBe(wrapper.get('[data-active]').attributes('id'))
    await wrapper.get(next).trigger('click')
    expect(wrapper.emitted('update:page')).toEqual([[2], [1], [2], [4]])
  })

  it('wraps in both directions with loop', async () => {
    const wrapper = await renderCarousel({ loop: true })
    await wrapper.get(previous).trigger('click')
    expect(wrapper.get('[data-active]').text()).toBe('Four')
    await wrapper.get(next).trigger('click')
    expect(wrapper.get('[data-active]').text()).toBe('One')
  })

  it.each([2, 'auto'] as const)('groups slides with slidesPerPage %s including the gap', async (slidesPerPage) => {
    const wrapper = await renderCarousel({ slidesPerPage }, 216)
    expect(wrapper.findAll('[role="tab"]')).toHaveLength(2)
    await wrapper.get(next).trigger('click')
    expect(wrapper.findAll('[data-active]').map(item => item.text())).toEqual(['Three', 'Four'])
    expect(wrapper.get(next).attributes('data-disabled')).toBe('')
  })

  it('pages when a slide is wider than the viewport', async () => {
    const wrapper = await renderCarousel({ slidesPerPage: 'auto' }, 80)
    await wrapper.get(next).trigger('click')
    expect(wrapper.get('[data-active]').text()).toBe('Two')
  })

  it('lets a page-change listener cancel navigation before updating the model', async () => {
    const wrapper = await renderCarousel({
      'defaultPage': 2,
      'onPage-change': (_page, details) => details.cancel(),
    })
    await wrapper.get(next).trigger('click')
    expect(wrapper.get('[data-active]').text()).toBe('Two')
    expect(wrapper.emitted('update:page')).toBeUndefined()
  })

  it('waits for controlled page and playing updates', async () => {
    const wrapper = await renderCarousel({ page: 2, playing: false })
    await wrapper.get(next).trigger('click')
    expect(wrapper.emitted('update:page')).toEqual([[3]])
    expect(wrapper.get('[data-active]').text()).toBe('Two')
    await wrapper.setProps({ page: 3 })
    expect(wrapper.get('[data-active]').text()).toBe('Three')
    await wrapper.get(toggle).trigger('click')
    expect(wrapper.emitted('update:playing')).toEqual([[true]])
    expect(wrapper.emitted('playing-change')?.[0]).toMatchObject([true, { reason: 'toggle-press' }])
    await wrapper.setProps({ playing: true })
    expect(wrapper.get(toggle).text()).toBe('Pause')
    expect(wrapper.get('[data-slot="carousel-content"]').attributes('aria-live')).toBe('off')
  })

  it('respects reduced motion for defaultPlaying and allows an explicit play request', async () => {
    const wrapper = await renderCarousel({ defaultPlaying: true })
    expect(wrapper.get(toggle).text()).toBe('Play')
    await wrapper.get(toggle).trigger('click')
    expect(wrapper.get(toggle).text()).toBe('Pause')
    await wrapper.get(next).trigger('click')
    expect(wrapper.get(toggle).text()).toBe('Play')
  })

  it('drops slide semantics and hides controls when disabled', async () => {
    const wrapper = await renderCarousel({ disabled: true })
    expect(wrapper.attributes('role')).toBeUndefined()
    expect(wrapper.find('[role="group"]').exists()).toBe(false)
    expect(wrapper.get(next).attributes('hidden')).toBeDefined()
    expect(wrapper.get(viewport).attributes('style')).toBeUndefined()
  })

  it('connects external controls and tracks the controller across attachment and removal', async () => {
    const visible = shallowRef(true)
    const Harness = defineComponent({
      setup() {
        const carousel = useCarousel()
        return { ...carousel, visible }
      },
      components: { CarouselRoot, CarouselItem, CarouselNavigation, CarouselIndicators, CarouselPlayToggle },
      template: `
        <CarouselNavigation :controller="controller" />
        <CarouselRoot v-if="visible" :controller="controller">
          <CarouselItem v-for="i in 4" :key="i">{{ i }}</CarouselItem>
        </CarouselRoot>
        <CarouselIndicators :controller="controller" />
        <CarouselPlayToggle :controller="controller" />
      `,
    })
    const wrapper = mount(Harness, { attachTo: document.body })
    layout(wrapper.get(viewport).element)
    await flushPromises()
    expect(wrapper.vm.pageCount).toBe(4)
    expect(wrapper.vm.canPrevious).toBe(false)
    expect(wrapper.vm.canNext).toBe(true)
    await wrapper.get(next).trigger('click')
    expect(wrapper.vm.page).toBe(2)
    wrapper.vm.next()
    expect(wrapper.vm.page).toBe(3)
    wrapper.vm.previous()
    expect(wrapper.vm.page).toBe(2)
    wrapper.vm.setPage(4)
    expect(wrapper.vm.progress).toBe(1)
    expect(wrapper.vm.canNext).toBe(false)
    await wrapper.get('[aria-label="Page 1"]').trigger('click')
    expect(wrapper.vm.page).toBe(1)
    wrapper.vm.play()
    expect(wrapper.vm.playing).toBe(true)
    wrapper.vm.pause()
    expect(wrapper.vm.playing).toBe(false)
    await wrapper.get(toggle).trigger('click')
    expect(wrapper.vm.playing).toBe(true)
    visible.value = false
    await flushPromises()
    expect(wrapper.vm.pageCount).toBeNull()
    expect(wrapper.vm.canNext).toBe(false)
    expect(wrapper.vm.playing).toBe(false)
  })
})
