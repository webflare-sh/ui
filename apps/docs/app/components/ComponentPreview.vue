<script setup lang="ts">
import { css } from 'styled-system/css'

defineProps<{ title: string }>()
</script>

<template>
  <WfAccordionRoot
    v-if="title === 'Accordion'"
    :items="[{ id: 'one', title: 'Details', content: 'Overview' }, { id: 'two', title: 'Settings', content: 'Preferences' }]"
    :css="{ root: css.raw({ gap: 'xs' }), trigger: css.raw({ paddingY: 'xs', paddingX: 'sm' }) }"
  />
  <WfAlertRoot
    v-else-if="title === 'Alert'"
    variant="success"
    :css="{ icon: css.raw({ color: 'neutral' }), description: css.raw({ color: 'neutral' }) }"
    spacing="md"
    text-size="md"
    icon-size="md"
    :messages="[{ description: 'Changes saved' }]"
  />
  <template v-else-if="title === 'Badge'">
    <WfBadgeRoot
      label="New"
      color="primary"
      size="sm"
    />
    <WfBadgeRoot
      label="Draft"
      size="sm"
    />
    <WfBadgeRoot
      label="Live"
      color="success"
      size="sm"
    />
  </template>
  <template v-else-if="title === 'Button'">
    <WfButton
      size="sm"
      label="Cancel"
    />
    <WfButton
      size="sm"
      color="primary"
      label="Save"
    />
  </template>
  <WfCardRoot
    v-else-if="title === 'Card'"
    :header="{ title: 'Project', css: { root: css.raw({ padding: 'sm' }) } }"
  >
    <WfCardBody :css="{ root: css.raw({ padding: 'sm' }) }">
      4 contributors
    </WfCardBody>
  </WfCardRoot>
  <WfCarouselRoot
    v-else-if="title === 'Carousel'"
    aria-label="Slide preview"
  >
    <WfCarouselItem
      v-for="i in 3"
      :key="i"
      :css="{ root: css.raw({ flex: '0 0 auto', p: 'md', bg: 'accent-subtle', borderRadius: 'md', fontWeight: 'bold' }) }"
    >
      0{{ i }}
    </WfCarouselItem>
  </WfCarouselRoot>
  <WfButton
    v-else-if="title === 'Dialog'"
    label="Open dialog"
  />
  <WfFieldInput
    v-else-if="title === 'Field'"
    label="Project name"
    placeholder="Design system"
  />
  <WfFlyoutRoot
    v-else-if="title === 'Flyout'"
    label="Options"
    :css="{ trigger: css.raw({ display: 'flex', alignItems: 'center', gap: 'xs' }) }"
    icon="icon icon-caret-down"
  />
  <WfFormPrompt
    v-else-if="title === 'Form'"
    id="preview-note"
    action="/components/form"
    name="note"
    placeholder="Add a note"
    :css="{ root: css.raw({ width: '100%' }), form: css.raw({ padding: 'xs', gap: 'xs' }), textarea: css.raw({ minHeight: '32px', height: '32px' }) }"
  >
    <template #footer>
      <WfButton
        size="sm"
        label="Save"
      />
    </template>
  </WfFormPrompt>
  <WfHeroLead
    v-else-if="title === 'Hero'"
    headline="Build with Vue"
    headline-tag="div"
    size="sm"
    gap="sm"
    align-items="center"
  >
    <template #actions>
      <WfButton
        size="sm"
        label="Get started"
        color="primary"
      />
    </template>
  </WfHeroLead>
  <WfListRoot
    v-else-if="title === 'List'"
    size="sm"
    state="success"
    :items="[{ content: 'Draft' }, { content: 'Review' }, { content: 'Publish', state: 'info' }]"
  />
  <template v-else-if="title === 'Loader'">
    <WfLoader :size="24" />
    <WfLoader />
  </template>
  <WfPricingCardRoot
    v-else-if="title === 'Pricing Card'"
    title="Starter"
    price="$8 / month"
    highlight
  >
    <WfPricingCardHeader :css="{ root: css.raw({ padding: 'sm' }) }">
      <template #append>
        <WfPricingCardPricing :css="{ price: css.raw({ fontSize: 'md' }) }" />
      </template>
    </WfPricingCardHeader>
  </WfPricingCardRoot>
  <WfProgressRoot
    v-else-if="title === 'Progress'"
    :model-value="65"
    show-value
  />
  <WfSwitchRoot
    v-else-if="title === 'Switch'"
    label="Autosave"
    :model-value="true"
  />
  <WfTabRoot
    v-else-if="title === 'Tab'"
    default-value="day"
    :items="[{ label: 'Day', value: 'day' }, { label: 'Week', value: 'week' }]"
  />
</template>
