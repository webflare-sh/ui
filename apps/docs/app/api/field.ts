import type { FieldSharedProps } from '@webflare/ui'
import type { ComposableReference, Prop, Reference } from './types'

const classes: Prop = ['unknown', '—', 'Additional Vue classes.']
const size: Prop = ['\'sm\' | \'md\' | \'lg\'', 'md', 'Visual scale.']
const disabled: Prop = ['boolean', 'false', 'Prevent interaction and omit the value from form submission.']
const required: Prop = ['boolean', 'false', 'Mark the field as required.']
const id: Prop = ['string', 'generated', 'Base ID for the control and its associated text.']
const placeholder: Prop = ['string | null', '—', 'Hint shown while empty.']
const options: Prop = ['FieldOption[]', '[]', 'Each option has a string label and value and an optional disabled boolean.']
const message: Prop = ['string | null', 'null', 'Helper text as trusted HTML.']
const error: Prop = ['string | null', 'null', 'Trusted HTML error. A nonempty string marks the control invalid.']

const fieldKeys = ['root', 'label', 'control', 'footer', 'message', 'error'] as const
const partCss: Prop = ['FieldPartCss', '—', 'Override the outer element.']

export const shared = {
  id, name: ['string', '—', 'Form submission key.'],
  label: ['string | null', '—', 'Visible control label.'],
  disabled, required, size,
  message: [message[0], '—', message[2]],
  error: [error[0], '—', error[2]],
  class: ['unknown', '—', 'Additional classes for the control.'],
  css: ['FieldCss', '—', 'Override the field wrapper, label, control and feedback.'],
} satisfies Record<keyof FieldSharedProps, Prop>

const text: Prop = ['string | null', '—', 'Current value bound with v-model.']
const toggle: Prop = ['boolean | null', '—', 'Checked state bound with v-model.']
const stringEvents = { 'update:modelValue': 'string | null | undefined · v-model' }
const toggleEvents = { 'update:modelValue': 'boolean | null | undefined · v-model' }
const feedback = {
  id: ['string', 'context', 'Override the contextual ID.'],
  message: ['string | null', 'null', 'Trusted HTML. Falls back to the corresponding FieldBase text.'],
  class: classes,
  css: partCss,
} satisfies Record<string, Prop>

export const field: Reference = [
  {
    name: 'FieldInput', description: 'Single line. Native attributes such as maxlength pass through to the input. Number values are strings.',
    props: {
      modelValue: text, placeholder,
      type: ['\'text\' | \'email\' | \'url\' | \'tel\' | \'search\' | \'password\' | \'number\' | \'date\'', 'text', 'Native input type.'],
      autocomplete: ['string | null', '—', 'Browser autofill hint.'],
    },
    events: stringEvents, css: [...fieldKeys],
  },
  {
    name: 'FieldTextarea', description: 'Multiline text with native textarea attributes and manual resizing.',
    props: { modelValue: text, placeholder, rows: ['number', '5', 'Visible lines.'] }, events: stringEvents, css: [...fieldKeys],
  },
  {
    name: 'FieldSelect', description: 'Choose one option from a listbox. Null and the empty string show the placeholder.',
    props: { modelValue: text, placeholder, options }, events: stringEvents, css: [...fieldKeys],
  },
  {
    name: 'FieldCheckbox', description: 'Independent choice with an inline label. A named checkbox submits "on" when checked.',
    props: { modelValue: toggle }, events: toggleEvents, css: [...fieldKeys],
  },
  {
    name: 'FieldRadioGroup', description: 'Choose one string value. Arrow keys move the selection past disabled options.',
    props: { modelValue: text, options }, events: stringEvents, css: [...fieldKeys],
  },
  {
    name: 'FieldSwitch', description: 'Space toggles the setting. Enter submits the form without toggling.',
    props: { modelValue: toggle, css: ['FieldSwitchCss', '—', 'Root also styles the inline group unless group is supplied. Control overrides track.'] },
    events: toggleEvents, css: [...fieldKeys, 'group', 'track', 'thumb'],
  },
  {
    name: 'FieldUrl', description: 'Edit the host and path. The model and submitted value include the selected protocol.',
    props: {
      modelValue: text, placeholder,
      autocomplete: ['string | null', 'url', 'Browser autofill hint.'],
      defaultProtocol: ['\'http\' | \'https\'', 'https', 'Initial scheme for an unprefixed value.'],
      css: ['FieldUrlCss', '—', 'Root also styles the URL group unless group is supplied. Control overrides input.'],
    },
    events: stringEvents, css: [...fieldKeys, 'group', 'protocol', 'input'],
  },
  {
    name: 'FieldBase', description: 'Provides IDs, validation and feedback to the parts below. These five primitives have independent props.',
    props: {
      id, error, message, class: classes,
      label: shared.label, required, disabled: ['boolean', 'false', 'Mark the built-in label as disabled.'],
      footer: ['boolean', 'false', 'Render the built-in message and error row.'],
      css: ['FieldBaseCss', '—', 'Override the wrapper and built-in parts.'],
    },
    slots: { default: 'Custom control and any manually composed parts.' },
    css: ['root', 'label', 'footer', 'message', 'error'],
  },
  {
    name: 'FieldLabel', description: 'Associates text with the control.',
    props: {
      label: ['string', '—', 'Label text.', true], for: ['string', 'context', 'Target control ID.'],
      size, required, disabled: ['boolean', 'false', 'Set aria-disabled on the label.'], class: classes, css: partCss,
    },
    css: ['root'],
  },
  { name: 'FieldError', description: 'Displays an error with role="alert".', props: feedback, css: ['root'] },
  { name: 'FieldMessage', description: 'Displays helper text.', props: feedback, css: ['root'] },
  { name: 'FieldRequired', description: 'Decorative required marker hidden from assistive technology.', props: { css: partCss }, css: ['root'] },
]

export const composables = [{
  name: 'useField',
  signature: 'useField()',
  description: 'Call in a custom control inside FieldBase. Set inheritAttrs to false and bind controlAttrs($attrs) to its native element.',
  parameters: {},
  returns: {
    id: 'ComputedRef<string> · Control ID targeted by the field label.',
    invalid: 'ComputedRef<boolean> · Whether the field has an error.',
    controlAttrs: '(attrs?) · Returns the attributes with the field ID, aria-invalid and deduplicated label and description references.',
  },
}] satisfies ComposableReference
