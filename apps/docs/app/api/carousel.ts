import type { ComposableReference, Reference } from './types'

export const carousel: Reference = [
  {
    name: 'CarouselRoot',
    description: 'Provides scroll state to descendants. Navigation uses the direct children of the viewport at mount.',
    props: {
      scrollMode: ['\'item\' | \'viewport\'', 'item', 'Move one item or past the fully visible items.'],
      wheelNavigation: ['boolean', 'false', 'Capture wheel input over the viewport, preventing page scrolling.'],
      css: ['CarouselRootCss', '—', 'Override individual parts.'],
    },
    slots: {
      'carousel-before': 'Before the scroll area.',
      'default': 'CarouselItem children inside the list.',
      'carousel-after': 'After the scroll area.',
    },
    css: ['root', 'viewport'],
  },
  {
    name: 'CarouselItem',
    description: 'A list item that snaps to the start of the viewport.',
    props: {
      css: ['CarouselItemCss', '—', 'Override the root styles.'],
    },
    slots: {
      default: 'Slide content.',
    },
    css: ['root'],
  },
  {
    name: 'CarouselNavigation',
    description: 'Reads the nearest root’s navigation state.',
    props: {
      prevLabel: ['string', 'Prev', 'Text of the previous button.'],
      nextLabel: ['string', 'Next', 'Text of the next button.'],
      css: ['CarouselNavigationCss', '—', 'Override individual parts.'],
    },
    slots: {
      'action-prev': '{ handlePrev, disabled } · Replace the previous button.',
      'action-next': '{ handleNext, disabled } · Replace the next button.',
    },
    css: ['root', 'button'],
  },
]

export const composables = [{
  name: 'useCarousel',
  signature: 'useCarousel(options, carousel)',
  description: 'Adds navigation to a horizontal scroll container. Call during setup so its children can be measured on mount.',
  parameters: {
    'options.scrollMode': ['MaybeRefOrGetter<CarouselScrollMode>', '—', 'Pass item or viewport as a value, ref or getter.', true],
    'carousel': ['Ref<HTMLElement | null>', '—', 'The scroll container. Its direct children are slides.', true],
  },
  returns: {
    handleNext: '() => void · Scroll forward using the current mode.',
    handlePrev: '() => void · Scroll backward using the current mode.',
    handleWheel: '(event: WheelEvent) => void · Capture the dominant scroll axis with a 400 ms cooldown.',
    carouselItems: 'ShallowRef<HTMLElement[]> · Direct children collected on mount.',
    carouselItem: 'ComputedRef<HTMLElement | null> · Current navigation target, marked active.',
    currentCarouselItemIndex: 'Ref<number> · Zero-based target index. Manual scrolling does not update it.',
    visibleCarouselItems: 'ShallowRef<HTMLElement[]> · Intersecting items, including partially visible ones.',
    scrollDirection: 'Ref<\'prev\' | \'next\' | null> · Last requested direction.',
    allItemsVisible: 'ComputedRef<boolean> · True when every item in a nonempty list intersects the viewport.',
    pages: 'ComputedRef<number> · Total divided by visible count, rounded up. Zero when no items are visible.',
  },
}] satisfies ComposableReference
