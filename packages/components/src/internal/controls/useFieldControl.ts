import { computed, inject, useId, type AriaAttributes } from 'vue'
import { fieldContextKey } from './context'
import type { ControlValid } from './types'

function mergeIds(...lists: unknown[]) {
  const ids = lists.flatMap(list => typeof list === 'string' ? list.split(/\s+/) : [])
  return [...new Set(ids.filter(Boolean))].join(' ') || undefined
}

export function useFieldControl(props: { id?: string, valid?: ControlValid }, labelMode: 'native' | 'composite' = 'native') {
  const field = inject(fieldContextKey, null)
  const autoId = field ? undefined : useId()
  const id = computed(() => props.id || field?.fieldId.value || `field-${autoId}`)

  const valid = computed<ControlValid>(() => {
    if (props.valid === true || props.valid === false) {
      return props.valid
    }
    return field?.hasError.value ? false : 'none'
  })
  const invalid = computed(() => valid.value === false)

  // Read fallthrough attributes during render so changes to them are reflected too.
  function controlAttrs(attrs: Record<string, unknown> & Pick<AriaAttributes, 'aria-invalid'> = {}) {
    return {
      ...attrs,
      'id': id.value,
      'aria-invalid': invalid.value || attrs['aria-invalid'] || false,
      'aria-describedby': mergeIds(field?.errorId.value, field?.messageId.value, attrs['aria-describedby']),
      'aria-labelledby': mergeIds(labelMode === 'composite' && field?.labelId.value, attrs['aria-labelledby']),
    }
  }

  return { id, valid, invalid, controlAttrs }
}
