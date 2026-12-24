import { defineComponent, h, type Component } from 'vue'
import Field, { useField } from '../src/components/Field'
import SwitchRoot from '../src/components/Switch/SwitchRoot.vue'

interface ControlCase {
  name: string
  component: Component
  selector: string
  composite?: boolean
  inline?: boolean
}

export const fields: ControlCase[] = [
  { name: 'Input', component: Field.Input, selector: 'input' },
  { name: 'Textarea', component: Field.Textarea, selector: 'textarea' },
  { name: 'Select', component: Field.Select, selector: '[role="combobox"]', composite: true },
  { name: 'Checkbox', component: Field.Checkbox, selector: '[role="checkbox"]', inline: true },
  { name: 'RadioGroup', component: Field.RadioGroup, selector: '[role="radiogroup"]', composite: true },
  { name: 'Switch', component: Field.Switch, selector: '[role="switch"]', inline: true },
  { name: 'Url', component: Field.Url, selector: 'input[type="text"]' },
]

export const controls: ControlCase[] = [...fields, { name: 'SwitchRoot', component: SwitchRoot, selector: '[role="switch"]', inline: true }]

export const CustomInput = defineComponent({
  inheritAttrs: false,
  setup(_, { attrs }) {
    const { controlAttrs } = useField()
    return () => h('input', controlAttrs(attrs))
  },
})
