import AlertRoot from './AlertRoot.vue'

export { AlertRoot }

export type { AlertMessage, AlertCss } from './types'

const Alert: {
  Root: typeof AlertRoot
} = {
  Root: AlertRoot,
}

export default Alert
