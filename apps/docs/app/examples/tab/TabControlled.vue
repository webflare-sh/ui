<script setup lang="ts">
import { shallowRef } from 'vue'
import { css } from 'styled-system/css'
import type { TabChangePayload, TabItemData } from '@webflare/ui'

const selected = shallowRef('drafts')
const change = shallowRef<TabChangePayload>()
const items: TabItemData[] = [
  { value: 'drafts', label: 'Drafts' },
  { value: 'live', label: 'Live' },
]
</script>

<template>
  <div :class="css({ display: 'grid', gap: 'md' })">
    <WfTabRoot
      v-model="selected"
      :items="items"
      @change="change = $event"
    />
    <p>{{ selected === 'drafts' ? 'Two drafts need review.' : 'Five articles are live.' }}</p>
    <output v-if="change">{{ change.value }} · {{ change.direction }}</output>
  </div>
</template>
