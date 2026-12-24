import type { ComputedRef, InjectionKey } from 'vue'
import { createInjectionKey } from '../../composables/injection-key'

export type FieldContext = {
  fieldId: ComputedRef<string>
  labelId: ComputedRef<string | undefined>
  errorId: ComputedRef<string | null>
  messageId: ComputedRef<string | null>
  hasError: ComputedRef<boolean>
  errorMessage: ComputedRef<string | null>
  message: ComputedRef<string | null>
}

export const fieldContextKey: InjectionKey<FieldContext> = createInjectionKey<FieldContext>('fieldContext')
