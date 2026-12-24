<script setup lang="ts">
import { pricingCard } from '~/api/pricing-card'
import PricingCardBasic from '~/examples/pricing-card/PricingCardBasic.vue'
import { snippet as usageCode } from '~/examples/pricing-card/PricingCardBasic.vue?raw'
import PricingCardHighlight from '~/examples/pricing-card/PricingCardHighlight.vue'
import { snippet as highlightCode } from '~/examples/pricing-card/PricingCardHighlight.vue?raw'
import PricingCardCustom from '~/examples/pricing-card/PricingCardCustom.vue'
import { snippet as customCode } from '~/examples/pricing-card/PricingCardCustom.vue?raw'

const sections = {
  usage: 'Usage',
  highlight: 'Highlight and overrides',
  custom: 'Typed CSS overrides',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <p>Pass data to the root and place the pricing line in the header’s append slot.</p>
      <DocDemo :code="usageCode">
        <PricingCardBasic />
      </DocDemo>
    </template>
    <template #highlight>
      <p>The badge and highlight are independent. Switch billing periods to override the root price on the pricing part.</p>
      <DocDemo :code="highlightCode">
        <PricingCardHighlight />
      </DocDemo>
    </template>
    <template #custom>
      <p>Each part accepts its own map. Style the feature markers through the body.</p>
      <DocDemo :code="customCode">
        <PricingCardCustom />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import <code>PricingCard</code> from <code>@webflare/ui</code> for Root, Badge, Header, Pricing and Body. In Nuxt use the WfPricingCard prefix. The root shares data through context. Child props take precedence. The body renders features through <NuxtLink to="/components/list">List</NuxtLink>.</p>
    </template>
    <template #api>
      <DocApiSection :parts="pricingCard" />
    </template>
    <template #accessibility>
      <p>Use <code>title-tag</code> to place the plan in the heading hierarchy. State the billing period alongside each price and add a text badge to explain emphasis. Sanitize untrusted feature HTML.</p>
    </template>
  </DocArticle>
</template>
