import DialogRoot from './DialogRoot.vue'

export { DialogRoot }

export type { DialogCss } from './DialogRoot.vue'

const Dialog: {
  Root: typeof DialogRoot
} = {
  Root: DialogRoot,
}

export default Dialog
