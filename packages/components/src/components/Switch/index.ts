import SwitchRoot from './SwitchRoot.vue'

export { SwitchRoot }

export type { SwitchCss } from './types'

const Switch: {
  Root: typeof SwitchRoot
} = {
  Root: SwitchRoot,
}

export default Switch
