import ProgressRoot from './ProgressRoot.vue'

export { ProgressRoot }

export type {
  ProgressColor,
  ProgressCss,
  ProgressSize,
} from './types'

const Progress: {
  Root: typeof ProgressRoot
} = {
  Root: ProgressRoot,
}

export default Progress
