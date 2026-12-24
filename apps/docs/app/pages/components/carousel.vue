<script setup lang="ts">
import { carousel, composables } from '~/api/carousel'
import CarouselBasic from '~/examples/carousel/CarouselBasic.vue'
import { snippet as usageCode } from '~/examples/carousel/CarouselBasic.vue?raw'
import CarouselPages from '~/examples/carousel/CarouselPages.vue'
import { snippet as pagesCode } from '~/examples/carousel/CarouselPages.vue?raw'
import CarouselViewport from '~/examples/carousel/CarouselViewport.vue'
import { snippet as viewportCode } from '~/examples/carousel/CarouselViewport.vue?raw'
import CarouselCustom from '~/examples/carousel/CarouselCustom.vue'
import { snippet as customCode } from '~/examples/carousel/CarouselCustom.vue?raw'
import CarouselAutoplay from '~/examples/carousel/CarouselAutoplay.vue'
import { snippet as autoplayCode } from '~/examples/carousel/CarouselAutoplay.vue?raw'
import CarouselControls from '~/examples/carousel/CarouselControls.vue'
import { snippet as controlsCode } from '~/examples/carousel/CarouselControls.vue?raw'

const sections = {
  usage: 'Usage',
  pages: 'Slides per page',
  viewport: 'Variable widths',
  custom: 'Loop and custom controls',
  autoplay: 'Autoplay',
  controls: 'External controls',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <p>Use Previous and Next, drag a slide or focus the viewport and press an arrow key. Bind <code>v-model:page</code> to show the current page. Pages start at 1.</p>
      <DocDemo :code="usageCode">
        <CarouselBasic />
      </DocDemo>
    </template>
    <template #pages>
      <p>Each slide fills the viewport by default. To show two at once, subtract half the 16px gap from each slide’s width. Set <code>:slides-per-page="2"</code> to advance by pairs. The dots follow the measured page count.</p>
      <DocDemo :code="pagesCode">
        <CarouselPages />
      </DocDemo>
    </template>
    <template #viewport>
      <p>With <code>slides-per-page="auto"</code>, UI SDK measures the slides and groups as many as fit. Resize the window to see the dots change. Pages that snap to the same position merge.</p>
      <DocDemo :code="viewportCode">
        <CarouselViewport />
      </DocDemo>
    </template>
    <template #custom>
      <p>Press Previous on the first book to wrap to the last. The SDK reorders slides with CSS when there is room. Each dot has a book title for its accessible name.</p>
      <p>The navigation slots replace the contents of the buttons. Put icons or text inside them and set <code>prev-label</code> and <code>next-label</code> for screen readers.</p>
      <DocDemo :code="customCode">
        <CarouselCustom />
      </DocDemo>
    </template>
    <template #autoplay>
      <p>Place the play toggle before the slides. With <code>default-playing</code>, rotation starts unless the visitor prefers reduced motion. Hover pauses it temporarily. Moving keyboard focus inside or changing pages manually stops it. To control rotation yourself, bind <code>v-model:playing</code>.</p>
      <DocDemo :code="autoplayCode">
        <CarouselAutoplay />
      </DocDemo>
    </template>
    <template #controls>
      <p>Call <a href="#useCarousel">useCarousel()</a> once during setup. Pass its controller to the root and any navigation, indicators or play toggle outside it. You can also call the actions directly from your own buttons.</p>
      <DocDemo :code="controlsCode">
        <CarouselControls />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import <code>Carousel</code> from <code>@webflare/ui</code> and compose Root, Item, Navigation, Indicators, Indicator and PlayToggle. Nuxt exposes each part with a Wf prefix, such as <code>WfCarouselItem</code>.</p>
      <p>Place controls in <code>#before</code> or <code>#after</code>. The root wraps a scrolling viewport and a flex container. Set the gap on <code>css.content</code> and the slide size on each item’s <code>css.root</code>. For a vertical carousel, set <code>orientation="vertical"</code> and give <code>css.viewport</code> a height.</p>
      <p>Upgrading from 0.2.x? Replace <code>scrollMode="item"</code> with the default step of 1 and <code>scrollMode="viewport"</code> with <code>slides-per-page="auto"</code>. Remove <code>wheelNavigation</code>. Touch, trackpad and wheel input scroll natively along the carousel axis, leaving vertical page scrolling available over horizontal slides.</p>
    </template>
    <template #api>
      <DocApiSection
        :parts="carousel"
        :composables="composables"
      />
    </template>
    <template #accessibility>
      <p>Give each region a distinct <code>aria-label</code>. Slides receive position labels automatically. Slides less than half visible become inert unless they still hold focus. The end buttons stay focusable and report <code>aria-disabled</code>.</p>
      <p>Use Left and Right on a horizontal viewport, Up and Down on a vertical one, or Home and End for the first and last pages. Tab reaches the selected dot. Arrow keys move between dots.</p>
    </template>
  </DocArticle>
</template>
