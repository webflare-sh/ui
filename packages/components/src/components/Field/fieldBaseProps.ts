import type { FieldSharedProps } from './types'

/** Only field chrome goes on the wrapper. Inline controls render their own label. */
export function fieldBaseProps({ id, label, disabled, required, message, error, css }: FieldSharedProps, placement: 'above' | 'inline' = 'above') {
  return { id, label: placement === 'inline' ? undefined : label, disabled, required, message, error, css, footer: true }
}
