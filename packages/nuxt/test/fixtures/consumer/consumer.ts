import * as UI from '@webflare/ui'
import type { SystemStyleObject } from '@webflare/ui/types'
import LeafButton from '@webflare/ui/vue/Button'
import { useField } from '@webflare/ui/vue/useField'
import { useFormData } from '@webflare/ui/vue/useFormData'

const root: SystemStyleObject = { bg: 'primary' }
const styles: UI.ButtonCss = { root }
// @ts-expect-error A slot override must be a style object.
const invalid: UI.ButtonCss = { root: 42 }

const button: typeof UI.Button = LeafButton
const props: InstanceType<typeof button>['$props'] = { label: 'Publish', css: styles }
const option: UI.FieldOption = { label: 'Email', value: 'email' }
const values: UI.FormValues | null = useFormData(null).getValues()

const field: typeof UI.useField = useField
const fieldCss: UI.FieldCss = { root, label: root, control: root, message: root, error: root }
const switchProps: InstanceType<typeof UI.Field.Switch>['$props'] = { css: { ...fieldCss, track: root, thumb: root } }
const urlProps: InstanceType<typeof UI.Field.Url>['$props'] = { css: { ...fieldCss, protocol: root, input: root } }

type PageChange = NonNullable<InstanceType<typeof UI.Carousel.Root>['$props']['onPage-change']>
declare const onPageChange: PageChange
declare const details: UI.CarouselPageChangeDetails
onPageChange(1, details)
// @ts-expect-error The page event requires change details.
onPageChange(1, 'next')
