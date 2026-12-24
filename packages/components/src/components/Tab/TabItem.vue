<script setup lang="ts">
import { TabsTab } from '@ui-sdk/vue/tabs'
import { rawTabStyles as styles } from './styles'
import { withCss } from '../../internal/css'
import type { TabItemCss, TabItemData } from './types'

const props = defineProps<TabItemData & {
  css?: TabItemCss
}>()
</script>

<template>
  <TabsTab
    :value="value"
    :data-tab-value="value"
    :disabled="disabled"
    :class="withCss(styles.item, props.css?.root)"
  >
    <slot name="icon">
      <span
        v-if="icon"
        :class="[`icon icon-${icon}`, withCss(styles.icon, props.css?.icon)]"
        aria-hidden="true"
      />
    </slot>
    <slot>
      <span
        v-html="label"
      />
    </slot>
  </TabsTab>
</template>
