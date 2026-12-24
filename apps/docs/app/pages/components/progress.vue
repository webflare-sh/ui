<script setup lang="ts">
import { progress } from '~/api/progress'
import ProgressBasic from '~/examples/progress/ProgressBasic.vue'
import { snippet as usageCode } from '~/examples/progress/ProgressBasic.vue?raw'
import ProgressVariants from '~/examples/progress/ProgressVariants.vue'
import { snippet as variantsCode } from '~/examples/progress/ProgressVariants.vue?raw'
import ProgressIndeterminate from '~/examples/progress/ProgressIndeterminate.vue'
import { snippet as indeterminateCode } from '~/examples/progress/ProgressIndeterminate.vue?raw'
import ProgressInteractive from '~/examples/progress/ProgressInteractive.vue'
import { snippet as rangeCode } from '~/examples/progress/ProgressInteractive.vue?raw'

const sections = {
  usage: 'Usage',
  variants: 'Colors and sizes',
  indeterminate: 'Indeterminate progress',
  range: 'Custom value and range',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <p>The indicator uses a fractional width while the visible value rounds to a whole percentage.</p>
      <DocDemo :code="usageCode">
        <ProgressBasic />
      </DocDemo>
    </template>
    <template #variants>
      <p>Combine the indicator color with text that describes the task.</p>
      <DocDemo :code="variantsCode">
        <ProgressVariants />
      </DocDemo>
    </template>
    <template #indeterminate>
      <p>Pass null or omit the value while the total is unknown.</p>
      <DocDemo :code="indeterminateCode">
        <ProgressIndeterminate />
      </DocDemo>
    </template>
    <template #range>
      <p>The range input owns the value. Bind it to the bar with <code>:model-value</code> and use the value slot to show units.</p>
      <DocDemo :code="rangeCode">
        <ProgressInteractive />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import <code>ProgressRoot</code> or use <code>Progress.Root</code> from <code>@webflare/ui</code>. Nuxt registers <code>WfProgressRoot</code>. Pass a number between zero and max. For a compact activity indicator, see <NuxtLink to="/components/loader">Loader</NuxtLink>.</p>
      <p>The outer wrapper is the UI SDK progressbar. It contains the optional value followed by the track and its indicator. UI SDK sets <code>--progress-value</code> on the wrapper and writes the indicator’s width and logical start inset inline for numeric values. Use <code>[data-indeterminate]</code>, <code>[data-progressing]</code> and <code>[data-complete]</code> for state styles.</p>
    </template>
    <template #api>
      <DocApiSection :parts="progress" />
    </template>
    <template #accessibility>
      <p>Use <code>getValueLabel</code> to name the progress bar and <code>getValueText</code> to describe units. The name defaults to the rounded percentage or “Progress” when indeterminate. The visible value is hidden from screen readers to avoid repeating the value text. Keep interactive controls outside the track.</p>
    </template>
  </DocArticle>
</template>
