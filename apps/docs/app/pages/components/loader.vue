<script setup lang="ts">
import { loader } from '~/api/loader'
import LoaderBasic from '~/examples/loader/LoaderBasic.vue'
import { snippet as usageCode } from '~/examples/loader/LoaderBasic.vue?raw'
import LoaderSizes from '~/examples/loader/LoaderSizes.vue'
import { snippet as sizesCode } from '~/examples/loader/LoaderSizes.vue?raw'
import LoaderInline from '~/examples/loader/LoaderInline.vue'
import { snippet as inlineCode } from '~/examples/loader/LoaderInline.vue?raw'
import LoaderControls from '~/examples/loader/LoaderControls.vue'
import { snippet as controlsCode } from '~/examples/loader/LoaderControls.vue?raw'

const sections = {
  usage: 'Usage',
  sizes: 'Diameter scale',
  inline: 'Inline activity',
  controls: 'Loading controls',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <DocDemo :code="usageCode">
        <LoaderBasic />
      </DocDemo>
    </template>
    <template #sizes>
      <p>Sizes snap to the nearest supported diameter in pixels. A tie favors the smaller size, so 60 becomes 56.</p>
      <DocDemo :code="sizesCode">
        <LoaderSizes />
      </DocDemo>
    </template>
    <template #inline>
      <p>Pair a small loader with a visible status message.</p>
      <DocDemo :code="inlineCode">
        <LoaderInline />
      </DocDemo>
    </template>
    <template #controls>
      <p>Disable the action while it runs. The loader sits next to the button so both keep their accessible names.</p>
      <DocDemo :code="controlsCode">
        <LoaderControls />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import the standalone <code>Loader</code> from <code>@webflare/ui</code> or use <code>WfLoader</code> in Nuxt. Center it in an empty panel while data loads. Switch to <NuxtLink to="/components/progress">Progress</NuxtLink> when you know the total.</p>
    </template>
    <template #api>
      <DocApiSection :parts="loader" />
    </template>
    <template #accessibility>
      <p>Use a short label describing the task. The status exposes it to assistive technology. Remove the indicator when work finishes and make the result visible.</p>
    </template>
  </DocArticle>
</template>
