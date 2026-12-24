import type { CssMap } from '../../internal/css'

// Preserve event narrowing by reason for listeners shared with the SDK.
interface CarouselEvents {
  'previous-press': MouseEvent | KeyboardEvent
  'next-press': MouseEvent | KeyboardEvent
  'item-press': MouseEvent | KeyboardEvent
  'toggle-press': MouseEvent | KeyboardEvent
  'focus-in': FocusEvent
  'list-navigation': KeyboardEvent
  'swipe': PointerEvent | TouchEvent
  'scroll': Event
  'imperative': undefined
  'timeout': undefined
  'content-resize': undefined
}

type CarouselChangeDetails<Reason extends keyof CarouselEvents> = {
  [R in Reason]: {
    readonly reason: R
    readonly event?: CarouselEvents[R]
    readonly source: 'mouse' | 'touch' | 'pen' | 'keyboard' | 'virtual' | 'programmatic' | 'agent'
    readonly canceled: boolean
    cancel: () => void
  }
}[Reason]

type NavigationReason = 'previous-press' | 'next-press' | 'item-press' | 'list-navigation' | 'swipe' | 'scroll' | 'imperative'

export type CarouselPageChangeDetails = CarouselChangeDetails<NavigationReason | 'timeout' | 'content-resize'>
export type CarouselPlayingChangeDetails = CarouselChangeDetails<NavigationReason | 'toggle-press' | 'focus-in'>

export type CarouselRootCss = CssMap<'root' | 'viewport' | 'content'>
export type CarouselItemCss = CssMap<'root'>
export type CarouselNavigationCss = CssMap<'root' | 'button'>
export type CarouselIndicatorsCss = CssMap<'root' | 'indicator'>
export type CarouselIndicatorCss = CssMap<'root'>
export type CarouselPlayToggleCss = CssMap<'root'>
