import CarouselRoot from './CarouselRoot.vue'
import CarouselItem from './CarouselItem.vue'
import CarouselNavigation from './CarouselNavigation.vue'
import CarouselIndicators from './CarouselIndicators.vue'
import CarouselIndicator from './CarouselIndicator.vue'
import CarouselPlayToggle from './CarouselPlayToggle.vue'

export { CarouselRoot, CarouselItem, CarouselNavigation, CarouselIndicators, CarouselIndicator, CarouselPlayToggle }
export type { CarouselPageChangeDetails, CarouselPlayingChangeDetails, CarouselRootCss, CarouselItemCss, CarouselNavigationCss, CarouselIndicatorsCss, CarouselIndicatorCss, CarouselPlayToggleCss } from './types'

const Carousel: {
  Root: typeof CarouselRoot
  Item: typeof CarouselItem
  Navigation: typeof CarouselNavigation
  Indicators: typeof CarouselIndicators
  Indicator: typeof CarouselIndicator
  PlayToggle: typeof CarouselPlayToggle
} = {
  Root: CarouselRoot,
  Item: CarouselItem,
  Navigation: CarouselNavigation,
  Indicators: CarouselIndicators,
  Indicator: CarouselIndicator,
  PlayToggle: CarouselPlayToggle,
}

export default Carousel
