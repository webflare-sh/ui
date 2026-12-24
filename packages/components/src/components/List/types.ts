import type { ComputedRef } from 'vue'
import type { listStyles } from './styles'
import { createInjectionKey } from '../../composables/injection-key'
import type { CssMap } from '../../internal/css'

export type ListSize = 'sm' | 'md' | 'lg'
export type ListState = 'default' | 'primary' | 'success' | 'danger' | 'info'

/** Defaults a `ListRoot` hands to its items. An item's own props win. */
export interface ListContext {
  size: ListSize
  state: ListState
  styles: ReturnType<typeof listStyles.raw>
}

export const ListContextKey = createInjectionKey<ComputedRef<ListContext>>('ListContext')

export type ListRootCss = CssMap<'root'>
export type ListItemCss = CssMap<'root' | 'marker'>

export const stateIcons: Record<ListState, string> = {
  default: 'caret-right-bold',
  primary: 'caret-right-bold',
  success: 'check-bold',
  danger: 'x-bold',
  info: 'info-bold',
}
