import type { ControlSize } from '../../internal/controls/types'
import type { CssMap } from '../../internal/css'

export type SwitchCss = CssMap<'root' | 'track' | 'thumb' | 'label'>

export interface SwitchProps {
  id?: string
  name?: string
  label?: string | null
  disabled?: boolean
  required?: boolean
  size?: ControlSize
  css?: SwitchCss
  class?: unknown
}
