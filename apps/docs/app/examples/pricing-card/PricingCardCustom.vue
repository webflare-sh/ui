<script setup lang="ts">
import { css } from 'styled-system/css'
import type { PricingCardBodyCss, PricingCardRootCss } from '@webflare/ui'

const rootCss: PricingCardRootCss = {
  root: css.raw({ maxWidth: '360px', borderRadius: 'xl', boxShadow: 'card' }),
}
const bodyCss: PricingCardBodyCss = {
  feature: css.raw({ fontWeight: 'medium' }),
  featureIcon: css.raw({ color: 'neutral', backgroundColor: 'accent-subtle' }),
}
</script>

<template>
  <WfPricingCardRoot
    title="Studio"
    title-tag="h3"
    price="$48 per month"
    :features="['Unlimited projects', '<strong>Priority</strong> support']"
    :css="rootCss"
  >
    <WfPricingCardHeader :css="{ title: css.raw({ fontSize: 'xl' }) }">
      <template #append>
        <WfPricingCardPricing :css="{ price: css.raw({ fontSize: 'lg' }) }" />
      </template>
    </WfPricingCardHeader>
    <WfPricingCardBody :css="bodyCss" />
  </WfPricingCardRoot>
</template>
