import FormPrompt from './FormPrompt.vue'
import FormPromptFooter from './FormPromptFooter.vue'

export {
  FormPrompt,
  FormPromptFooter,
}

const Form: {
  Prompt: typeof FormPrompt
  PromptFooter: typeof FormPromptFooter
} = {
  Prompt: FormPrompt,
  PromptFooter: FormPromptFooter,
}

export default Form

export type { FormPromptCss } from './FormPrompt.vue'
export type { FormPromptFooterCss } from './FormPromptFooter.vue'
