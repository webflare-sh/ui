<script setup lang="ts">
import { computed } from 'vue'
import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger, createAccordionController } from '@ui-sdk/vue/accordion'
import { accordionStyles } from './styles'
import { withCss } from '../../internal/css'
import type { AccordionCss, AccordionItem as AccordionItemData } from './types'

const props = withDefaults(defineProps<{
  type?: 'single' | 'multiple'
  orientation?: 'vertical' | 'horizontal'
  size?: 'md' | 'lg'
  items: AccordionItemData[]
  css?: AccordionCss
}>(), {
  type: 'multiple',
  orientation: 'vertical',
  size: 'md',
})

const controller = createAccordionController()
const multiple = computed(() => props.type === 'multiple')
const styles = computed(() => accordionStyles.raw({
  orientation: props.orientation,
  size: props.size,
}))

// The SDK leaves directional navigation to the app.
function handleKeydown(event: KeyboardEvent, index: number) {
  const { key } = event
  const count = props.items.length
  let next: number
  if (key === 'Home') next = 0
  else if (key === 'End') next = count - 1
  else if (props.orientation === 'vertical' && (key === 'ArrowUp' || key === 'ArrowDown')) {
    next = index + (key === 'ArrowDown' ? 1 : -1)
  }
  else if (props.orientation === 'horizontal' && (key === 'ArrowLeft' || key === 'ArrowRight')) {
    const trigger = event.currentTarget as HTMLElement
    const rtl = trigger.closest<HTMLElement>('[dir]')?.dir === 'rtl' || getComputedStyle(trigger).direction === 'rtl'
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight'
    next = index + (key === forward ? 1 : -1)
  }
  else return

  event.preventDefault()
  const target = props.items[(next + count) % count]
  if (target) controller.focus(target.id)
}
</script>

<template>
  <Accordion
    :controller="controller"
    :multiple="multiple"
    :collapsible="multiple"
    :class="withCss(styles.root, props.css?.root)"
  >
    <AccordionItem
      v-for="(item, index) in items"
      :key="item.id"
      :value="item.id"
      :class="withCss(styles.item, props.css?.item)"
    >
      <AccordionHeader>
        <AccordionTrigger
          :class="withCss(styles.trigger, props.css?.trigger)"
          @keydown.self="handleKeydown($event, index)"
        >
          <slot
            name="icon"
            :item="item"
          >
            <span
              v-if="item.icon"
              :class="[`icon icon-${item.icon}`, withCss(styles.icon, props.css?.icon)]"
              aria-hidden="true"
            />
          </slot>
          <span :class="withCss(styles.title, props.css?.title)">
            <slot
              name="title"
              :item="item"
            >
              <span v-html="item.title" />
            </slot>
          </span>
          <span
            :class="['icon icon-caret-down-bold', withCss(styles.indicator, props.css?.indicator)]"
            data-trigger="icon"
            aria-hidden="true"
          />
        </AccordionTrigger>
      </AccordionHeader>

      <AccordionPanel :class="withCss(styles.content, props.css?.content)">
        <slot
          name="content"
          :item="item"
        >
          <div
            v-html="item.content"
          />
        </slot>
      </AccordionPanel>
    </AccordionItem>
  </Accordion>
</template>
