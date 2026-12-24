import { useFieldControl } from '../internal/controls/useFieldControl'

/** Bind controlAttrs($attrs) to a custom control inside Field.Base. */
export function useField() {
  const { id, invalid, controlAttrs } = useFieldControl({})
  return { id, invalid, controlAttrs }
}
