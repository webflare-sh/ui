import type * as UI from '@webflare/ui'

export type Prop = [type: string, defaultValue: string, description: string, required?: boolean]
export type Props = Record<string, Prop>

export interface ApiPart {
  name: string
  description: string
  props: Props
  events?: Record<string, string>
  slots?: Record<string, string>
  css?: string[]
}

type Library = typeof UI
type ComponentName = { [K in keyof Library]: Library[K] extends new () => { $props: object } ? K : never }[keyof Library]

type Part<K extends ComponentName, P = InstanceType<Library[K]>['$props']> = Omit<ApiPart, 'props' | 'css' | 'slots'> & {
  name: K
  props: Partial<Record<keyof P, Prop>>
  slots?: Record<keyof InstanceType<Library[K]>['$slots'], string>
  css?: Array<'css' extends keyof P ? keyof NonNullable<P['css']> : never>
}

export type Reference = { [K in ComponentName]: Part<K> }[ComponentName][]

type ComposableName = Extract<keyof Library, `use${string}`>
export type ComposableReference = {
  [K in ComposableName]: {
    name: K
    signature: string
    description: string
    parameters: Props
    returns: Record<keyof ReturnType<Library[K]>, string>
  }
}[ComposableName][]
