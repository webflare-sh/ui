<script setup lang="ts">
import { shallowRef } from 'vue'

const annual = shallowRef(false)
</script>

<template>
  <WfSwitchRoot
    v-model="annual"
    label="Annual billing"
  />
  <WfPricingCardRoot
    title="Team"
    title-tag="h3"
    price="$24 per month"
    highlight
    :features="['Five projects', 'Daily backups']"
    features-size="sm"
  >
    <WfPricingCardBadge />
    <WfPricingCardHeader>
      <template #append>
        <WfPricingCardPricing :price="annual ? '$240 per year' : undefined" />
      </template>
    </WfPricingCardHeader>
    <WfPricingCardBody />
  </WfPricingCardRoot>
</template>
