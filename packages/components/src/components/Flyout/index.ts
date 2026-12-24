import FlyoutRoot from './FlyoutRoot.vue'
import FlyoutDropdown from './FlyoutDropdown.vue'

export { FlyoutRoot, FlyoutDropdown }

export type { FlyoutRootCss, FlyoutDropdownCss } from './types'

const Flyout: {
  Root: typeof FlyoutRoot
  Dropdown: typeof FlyoutDropdown
} = {
  Root: FlyoutRoot,
  Dropdown: FlyoutDropdown,
}

export default Flyout
