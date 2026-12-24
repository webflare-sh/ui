import type { Ref } from 'vue'
import { createInjectionKey } from '../../composables/injection-key'
import type { CssMap } from '../../internal/css'

export interface FlyoutContext {
  align: Ref<'start' | 'end'>
}

export const FlyoutContextKey = createInjectionKey<FlyoutContext>('Flyout')

export type FlyoutRootCss = CssMap<'root' | 'trigger' | 'content'>
export type FlyoutDropdownCss = CssMap<'root'>
