import type { ChangeDetails } from '@ui-sdk/core'
import type { CarouselPageChangeReason } from '@ui-sdk/vue/carousel'
import * as UI from '@webflare/ui'
import { Button, type ButtonCss, type FieldOption } from '@webflare/ui/components'
import type { SystemStyleObject } from '@webflare/ui/types'
import LeafButton from '@webflare/ui/vue/Button'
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

type PageChange = NonNullable<InstanceType<typeof UI.Carousel.Root>['$props']['onPage-change']>
declare const onPageChange: PageChange
declare const details: ChangeDetails<CarouselPageChangeReason>
onPageChange(1, details)
// @ts-expect-error The SDK event requires change details.
onPageChange(1, 'next')
