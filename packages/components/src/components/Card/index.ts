import CardRoot from './CardRoot.vue'
import CardBody from './CardBody.vue'
import CardHeader from './CardHeader.vue'

export { CardRoot, CardBody, CardHeader }

export type { CardHeaderProps } from './CardHeader.vue'
export type { CardRootCss, CardHeaderCss, CardBodyCss } from './types'

const Card: {
  Root: typeof CardRoot
  Body: typeof CardBody
  Header: typeof CardHeader
} = {
  Root: CardRoot,
  Body: CardBody,
  Header: CardHeader,
}

export default Card
