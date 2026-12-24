import { computed, inject } from 'vue'
import { fieldContextKey } from '../../internal/controls/context'
import { withCss } from '../../internal/css'
import { defaultFieldStyles as styles } from './styles'
import type { FieldPartCss } from './types'

export interface FeedbackProps {
  message?: string | null
  id?: string
  class?: unknown
  css?: FieldPartCss
}

export function useFeedback(props: FeedbackProps, kind: 'message' | 'error') {
  const field = inject(fieldContextKey, null)
  const text = kind === 'error' ? field?.errorMessage : field?.message
  const target = kind === 'error' ? field?.errorId : field?.messageId
  return {
    message: computed(() => props.message || text?.value),
    id: computed(() => props.id || target?.value || undefined),
    classes: computed(() => withCss(styles[kind], props.css?.root)),
  }
}
