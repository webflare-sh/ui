import type { ComposableReference, Reference } from './types'

export const form: Reference = [
  {
    name: 'FormPrompt',
    description: 'Native submission follows validation. Use @submit.prevent for local handling.',
    props: {
      action: ['string', '—', 'Native form action.'],
      id: ['string', '—', 'Unique form ID.'],
      name: ['string', '—', 'Form name.'],
      method: ['\'get\' | \'post\'', 'post', 'Native form method.'],
      ariaLabel: ['string', '—', 'Accessible name for the form and the built-in textarea.'],
      placeholder: ['string', '—', 'Plain text hint for the built-in textarea.'],
      css: ['FormPromptCss', '—', 'Override individual parts.'],
    },
    events: {
      submit: 'SubmitEvent · Read event.currentTarget synchronously. Call preventDefault() to cancel submission.',
    },
    slots: {
      alert: 'Feedback above the form.',
      parameter: 'Inside the form before the textarea.',
      textarea: 'Replaces the uncontrolled UI SDK textarea named message.',
      footer: 'Additional fields and actions inside the form.',
    },
    css: ['root', 'form', 'textarea'],
  },
  {
    name: 'FormPromptFooter',
    description: 'Groups inputs and actions inside the footer slot.',
    props: {
      css: ['FormPromptFooterCss', '—', 'Override individual parts.'],
    },
    slots: {
      inputs: 'Additional controls.',
      action: 'Submit button or other actions.',
    },
    css: ['root', 'inputs', 'action'],
  },
]

export const composables = [{
  name: 'useFormData',
  signature: 'useFormData(form)',
  description: 'Reads the current controls on each call. Both methods return null when the form is unavailable.',
  parameters: {
    form: ['MaybeRefOrGetter<HTMLFormElement | null | undefined>', '—', 'A form element, ref or getter.', true],
  },
  returns: {
    getFormData: '() => FormData | null · Preserves files and repeated names. Use getAll for multiple values.',
    getValues: '() => FormValues | null · A Record<string, FormDataEntryValue> with the last entry for each name.',
  },
}] satisfies ComposableReference
