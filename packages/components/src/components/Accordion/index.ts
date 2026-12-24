import AccordionRoot from './AccordionRoot.vue'

export { AccordionRoot }

export type { AccordionItem, AccordionCss } from './types'

const Accordion: {
  Root: typeof AccordionRoot
} = {
  Root: AccordionRoot,
}

export default Accordion
