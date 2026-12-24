import type { ChangeDetails } from '@ui-sdk/core'
import type { CarouselPageChangeReason } from '@ui-sdk/vue/carousel'
import * as UI from '@webflare/ui'
import { Button, type ButtonCss, type FieldOption } from '@webflare/ui/components'
import type { SystemStyleObject } from '@webflare/ui/types'
import LeafButton from '@webflare/ui/vue/Button'
import { useField } from '@webflare/ui/vue/useField'
import { useFormData } from '@webflare/ui/vue/useFormData'

const root: SystemStyleObject = { bg: 'primary' }
const styles: ButtonCss = { root }
// @ts-expect-error A slot override must be a style object.
const invalid: ButtonCss = { root: 42 }

const button: typeof UI.Button = LeafButton
const alias: typeof LeafButton = Button
const props: InstanceType<typeof button>['$props'] = { label: 'Publish', css: styles }
const option: FieldOption = { label: 'Email', value: 'email' }
useFormData(null)

const field: typeof UI.useField = useField
const fieldCss: UI.FieldCss = { root, label: root, control: root, message: root, error: root }
const switchProps: InstanceType<typeof UI.Field.Switch>['$props'] = { css: { ...fieldCss, track: root, thumb: root } }
const urlProps: InstanceType<typeof UI.Field.Url>['$props'] = { css: { ...fieldCss, protocol: root, input: root } }

type PageChange = NonNullable<InstanceType<typeof UI.Carousel.Root>['$props']['onPage-change']>
declare const onPageChange: PageChange
declare const details: ChangeDetails<CarouselPageChangeReason>
onPageChange(1, details)
// @ts-expect-error The SDK event requires change details.
onPageChange(1, 'next')
