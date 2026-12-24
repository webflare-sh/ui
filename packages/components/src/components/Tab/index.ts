import TabRoot from './TabRoot.vue'
import TabItem from './TabItem.vue'

export { TabRoot, TabItem }

export type { TabItemData, TabChangePayload, TabRootCss, TabItemCss } from './types'

const Tab: {
  Root: typeof TabRoot
  Item: typeof TabItem
} = {
  Root: TabRoot,
  Item: TabItem,
}

export default Tab
