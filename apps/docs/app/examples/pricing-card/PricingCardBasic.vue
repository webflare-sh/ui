<template>
  <WfPricingCardRoot
    title="Starter"
    title-tag="h3"
    subtitle="For personal projects"
    price="$8"
    :features="['One project', 'Weekly backups']"
  >
    <WfPricingCardHeader>
      <template #after>
        <WfPricingCardPricing>
          <template #pricing-addon>
            per month
          </template>
        </WfPricingCardPricing>
      </template>
    </WfPricingCardHeader>
    <WfPricingCardBody />
  </WfPricingCardRoot>
</template>
