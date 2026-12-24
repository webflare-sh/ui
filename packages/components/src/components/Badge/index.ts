import BadgeRoot from './BadgeRoot.vue'

export { BadgeRoot }

export type { BadgeCss } from './BadgeRoot.vue'

const Badge: {
  Root: typeof BadgeRoot
} = {
  Root: BadgeRoot,
}

export default Badge
