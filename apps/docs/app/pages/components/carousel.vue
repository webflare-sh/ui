<script setup lang="ts">
import { carousel, composables } from '~/api/carousel'
import CarouselBasic from '~/examples/carousel/CarouselBasic.vue'
import { snippet as usageCode } from '~/examples/carousel/CarouselBasic.vue?raw'
import CarouselViewport from '~/examples/carousel/CarouselViewport.vue'
import { snippet as viewportCode } from '~/examples/carousel/CarouselViewport.vue?raw'
import CarouselCustom from '~/examples/carousel/CarouselCustom.vue'
import { snippet as customCode } from '~/examples/carousel/CarouselCustom.vue?raw'
import CarouselControls from '~/examples/carousel/CarouselControls.vue'
import { snippet as customMarkupCode } from '~/examples/carousel/CarouselControls.vue?raw'

const sections = {
  usage: 'Usage',
  viewport: 'Viewport scrolling',
  custom: 'Custom navigation',
  customMarkup: 'Using useCarousel',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <p>Use the buttons to move one item at a time.</p>
      <DocDemo :code="usageCode">
        <CarouselBasic />
      </DocDemo>
    </template>
    <template #viewport>
      <p>Move past the fully visible items. Enable wheel navigation to try scrolling over the slides. This captures wheel input and stops the page scrolling there.</p>
      <DocDemo :code="viewportCode">
        <CarouselViewport />
      </DocDemo>
    </template>
    <template #custom>
      <p>Pass each slot’s handler and disabled state to a <NuxtLink to="/components/button">Button</NuxtLink>. The slide background follows the document theme.</p>
      <DocDemo :code="customCode">
        <CarouselCustom />
      </DocDemo>
    </template>
    <template #customMarkup>
      <p>For custom markup, give the viewport a positioning context so slide offsets are relative to it. <a href="#useCarousel">See the return values</a>.</p>
      <DocDemo :code="customMarkupCode">
        <CarouselControls />
      </DocDemo>
    </template>
    <template #composition>
      <p>Use <code>Carousel.Root</code>, <code>Carousel.Item</code> and <code>Carousel.Navigation</code> from <code>@webflare/ui</code>. Nuxt exposes WfCarouselRoot, WfCarouselItem and WfCarouselNavigation. For controls inside the root, inject <code>CarouselContextKey</code> in a descendant. Its <code>CarouselContext</code> includes the composable result and the carousel element ref.</p>
    </template>
    <template #api>
      <DocApiSection
        :parts="carousel"
        :composables="composables"
      />
    </template>
    <template #accessibility>
      <p>Keep navigation buttons reachable by keyboard, including when wheel navigation is enabled. Label both directions and preserve disabled states when replacing the buttons.</p>
    </template>
  </DocArticle>
</template>
