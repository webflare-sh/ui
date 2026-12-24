import type { CssMap } from '../../internal/css'
import type { SwitchCss } from '../Switch/types'
import type { ControlSize, UrlCss } from '../../internal/controls/types'

/** Props every composed field (`Field.Input`, `Field.Select`, …) accepts. */
export interface FieldSharedProps {
  /** Base id. Auto-generated when omitted. */
  id?: string
  name?: string
  label?: string | null
  disabled?: boolean
  required?: boolean
  size?: ControlSize
  /** Helper text below the control, rendered as HTML. */
  message?: string | null
  /** Error text below the control, rendered as HTML. Also marks the control invalid. */
  error?: string | null
  /** Extra classes for the control element. */
  class?: unknown
  css?: FieldCss
}

export type FieldPartCss = CssMap<'root'>
export type FieldBaseCss = CssMap<'root' | 'label' | 'footer' | 'message' | 'error'>
export type FieldCss = FieldBaseCss & CssMap<'control'>
/** The legacy inner root inherits root unless group is provided. */
export type FieldSwitchCss = FieldCss & SwitchCss & CssMap<'group'>
export type FieldUrlCss = FieldCss & UrlCss & CssMap<'group'>
