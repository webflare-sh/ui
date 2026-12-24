import HeroLead from './HeroLead.vue'

export { HeroLead }

export type { HeroLeadCss } from './HeroLead.vue'

const Hero: {
  Lead: typeof HeroLead
} = {
  Lead: HeroLead,
}

export default Hero
