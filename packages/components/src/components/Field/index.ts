import FieldInput from './FieldInput.vue'
import FieldTextarea from './FieldTextarea.vue'
import FieldSelect from './FieldSelect.vue'
import FieldCheckbox from './FieldCheckbox.vue'
import FieldRadioGroup from './FieldRadioGroup.vue'
import FieldSwitch from './FieldSwitch.vue'
import FieldUrl from './FieldUrl.vue'
import FieldBase from './FieldBase.vue'
import FieldLabel from './FieldLabel.vue'
import FieldError from './FieldError.vue'
import FieldMessage from './FieldMessage.vue'
import FieldRequired from './FieldRequired.vue'

export {
  FieldInput,
  FieldTextarea,
  FieldSelect,
  FieldCheckbox,
  FieldRadioGroup,
  FieldSwitch,
  FieldUrl,
  FieldBase,
  FieldLabel,
  FieldError,
  FieldMessage,
  FieldRequired,
}

export type { FieldOption, UrlCss } from '../../internal/controls/types'
export { useField } from '../../composables/field'
export type { FieldSharedProps, FieldPartCss, FieldBaseCss, FieldCss, FieldSwitchCss, FieldUrlCss } from './types'

const Field: {
  Input: typeof FieldInput
  Textarea: typeof FieldTextarea
  Select: typeof FieldSelect
  Checkbox: typeof FieldCheckbox
  RadioGroup: typeof FieldRadioGroup
  Switch: typeof FieldSwitch
  Url: typeof FieldUrl
  Base: typeof FieldBase
  Label: typeof FieldLabel
  Error: typeof FieldError
  Message: typeof FieldMessage
  Required: typeof FieldRequired
} = {
  Input: FieldInput,
  Textarea: FieldTextarea,
  Select: FieldSelect,
  Checkbox: FieldCheckbox,
  RadioGroup: FieldRadioGroup,
  Switch: FieldSwitch,
  Url: FieldUrl,
  Base: FieldBase,
  Label: FieldLabel,
  Error: FieldError,
  Message: FieldMessage,
  Required: FieldRequired,
}

export default Field
