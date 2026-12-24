import CarouselRoot from './CarouselRoot.vue'
import CarouselItem from './CarouselItem.vue'
import CarouselNavigation from './CarouselNavigation.vue'
import CarouselIndicators from './CarouselIndicators.vue'
import CarouselIndicator from './CarouselIndicator.vue'
import CarouselPlayToggle from './CarouselPlayToggle.vue'

export { CarouselRoot, CarouselItem, CarouselNavigation, CarouselIndicators, CarouselIndicator, CarouselPlayToggle }
export type { CarouselRootCss, CarouselItemCss, CarouselNavigationCss, CarouselIndicatorsCss, CarouselIndicatorCss, CarouselPlayToggleCss } from './types'

export default {
  Root: CarouselRoot,
  Item: CarouselItem,
  Navigation: CarouselNavigation,
  Indicators: CarouselIndicators,
  Indicator: CarouselIndicator,
  PlayToggle: CarouselPlayToggle,
}
