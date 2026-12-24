import ListRoot from './ListRoot.vue'
import ListItem from './ListItem.vue'

export { ListRoot, ListItem }

export type { ListItemProps } from './ListItem.vue'
export type { ListRootCss, ListItemCss, ListSize, ListState } from './types'

const List: {
  Root: typeof ListRoot
  Item: typeof ListItem
} = {
  Root: ListRoot,
  Item: ListItem,
}

export default List
