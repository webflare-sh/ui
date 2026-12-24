import type { ComposableReference, Prop, Reference } from './types'

const controller: Prop = ['CarouselController', '—', 'Pass the controller from useCarousel() when outside the root.']

export const carousel: Reference = [
  {
    name: 'CarouselRoot',
    description: 'A UI SDK carousel region containing a viewport and a row or column of slides. Give the region an aria-label.',
    props: {
      page: ['number', '—', 'Controlled page, starting at 1. Bind with v-model:page.'],
      defaultPage: ['number', '1', 'Initial page when page is omitted.'],
      slidesPerPage: ['number | \'auto\'', '1', 'Slides per navigation step. Auto groups slides that fit together. Set widths on the items.'],
      loop: ['boolean', 'false', 'Wrap navigation between the last and first pages.'],
      align: ['\'start\' | \'center\' | \'end\'', 'start', 'Snap alignment of a page within the viewport.'],
      orientation: ['\'horizontal\' | \'vertical\'', 'horizontal', 'Scroll direction and arrow keys. Give a vertical viewport a bounded height.'],
      playing: ['boolean', '—', 'Controlled autoplay state. Bind with v-model:playing.'],
      defaultPlaying: ['boolean', 'false', 'Start rotating after mount unless reduced motion is preferred.'],
      interval: ['number', '5000', 'Milliseconds per page during autoplay.'],
      drag: ['boolean', 'true', 'Allow swipes, drags and native scrolling.'],
      dragFree: ['boolean', 'false', 'Allow a gesture to stop between pages. The nearest page becomes active.'],
      skipSnaps: ['boolean', 'false', 'Allow fast swipes past multiple pages.'],
      disabled: ['boolean', 'false', 'Remove carousel behavior and roles, and hide controls.'],
      controller: ['CarouselController', '—', 'Connect the root to the controller returned by useCarousel().'],
      css: ['CarouselRootCss', '—', 'Override the region, scrolling viewport and slide container.'],
    },
    events: {
      'update:page': 'number · New one-based page.',
      'update:playing': 'boolean · New autoplay state.',
      'page-change': 'page, details: CarouselPageChangeDetails · Read details.reason or call details.cancel() to prevent the change.',
      'page-change-complete': 'page · Fires when the slides settle.',
      'playing-change': 'playing, details: CarouselPlayingChangeDetails · Read details.reason or call details.cancel() to prevent the change.',
    },
    slots: {
      before: 'Before the viewport, for a heading or rotation control.',
      default: 'CarouselItem children inside the content element.',
      after: 'After the viewport, for indicators or navigation.',
    },
    css: ['root', 'viewport', 'content'],
  },
  {
    name: 'CarouselItem',
    description: 'A slide that fills the viewport by default. Override flex on the root to change its size.',
    props: {
      css: ['CarouselItemCss', '—', 'Override the slide styles.'],
    },
    slots: { default: 'Slide content.' },
    css: ['root'],
  },
  {
    name: 'CarouselNavigation',
    description: 'Previous and next buttons for the nearest root or an external controller.',
    props: {
      controller,
      prevLabel: ['string', 'Prev', 'Trusted HTML for the previous button. Its plain text names the control.'],
      nextLabel: ['string', 'Next', 'Trusted HTML for the next button. Its plain text names the control.'],
      css: ['CarouselNavigationCss', '—', 'Style the container and both buttons.'],
    },
    slots: {
      'action-prev': '{ disabled } · Content inside the previous button.',
      'action-next': '{ disabled } · Content inside the next button.',
    },
    css: ['root', 'button'],
  },
  {
    name: 'CarouselIndicators',
    description: 'A tablist with one dot per page after measurement. Set aria-label to name the group.',
    props: {
      controller,
      css: ['CarouselIndicatorsCss', '—', 'Style the group and its default dots.'],
    },
    slots: { default: '{ page, pageCount } · Supply CarouselIndicator children. The count is null before measurement.' },
    css: ['root', 'indicator'],
  },
  {
    name: 'CarouselIndicator',
    description: 'A page button inside CarouselIndicators. Pass aria-label to replace the default Page N label.',
    props: {
      page: ['number', '—', 'One-based page. Dots past the measured count are hidden.', true],
      css: ['CarouselIndicatorCss', '—', 'Style the button and its ::after dot.'],
    },
    css: ['root'],
  },
  {
    name: 'CarouselPlayToggle',
    description: 'Starts and stops autoplay. The default button text changes between Play and Pause.',
    props: {
      controller,
      css: ['CarouselPlayToggleCss', '—', 'Override the button styles.'],
    },
    slots: { default: '{ playing, paused } · Replace the button content. Paused indicates a temporary interruption such as hover.' },
    css: ['root'],
  },
]

export const composables = [{
  name: 'useCarousel',
  signature: 'useCarousel()',
  description: 'Call during setup. The SDK controller remains available for interoperability. Bind controller to one CarouselRoot. State follows the SDK through a subscription that Vue disposes with the scope.',
  parameters: {},
  returns: {
    controller: 'CarouselController · Pass to the root and any external controls.',
    page: 'ComputedRef<number> · Current page, starting at 1.',
    pageCount: 'ComputedRef<number | null> · Page count once measured.',
    canNext: 'ComputedRef<boolean> · Whether forward navigation is available.',
    canPrevious: 'ComputedRef<boolean> · Whether backward navigation is available.',
    playing: 'ComputedRef<boolean> · Whether rotation is enabled.',
    progress: 'ComputedRef<number> · Scroll progress from 0 to 1 on SDK state changes. Use --carousel-progress on the root for frame-by-frame animation.',
    next: '() => boolean · Advance one page.',
    previous: '() => boolean · Go back one page.',
    setPage: '(page: number) => boolean · Request a one-based page.',
    play: '() => boolean · Start rotation.',
    pause: '() => boolean · Stop rotation.',
  },
}] satisfies ComposableReference
