<script setup lang="ts">
import ButtonCustom from '~/examples/button/ButtonCustom.vue'
import { snippet } from '~/examples/button/ButtonCustom.vue?raw'
import { snippet as theme } from '~~/snippets/theme.ts.txt?raw'
import { snippet as fonts } from '~~/snippets/fonts.css.txt?raw'

const sections = { roles: 'Semantic colors', overrides: 'Style overrides', modes: 'Color modes', typography: 'Type and breakpoints', html: 'HTML content' }
</script>

<template>
  <DocArticle :sections="sections">
    <template #roles>
      <p>Use <code>surface</code> for the page, <code>surface.raised</code> for cards and <code>surface-muted</code> for quiet sections. Pair <code>neutral</code> text with <code>text.muted</code> descriptions. Separate panels with <code>border.card</code>.</p>
      <p>Use primary for the main action. For feedback, choose danger, success, warning or info. Inspect their resolved values in <NuxtLink to="/docs/tokens">Design tokens</NuxtLink>.</p>
    </template>
    <template #overrides>
      <p>Look up each component’s CSS keys in its API table. Wrap each style object in <code>css.raw()</code> so Panda can extract it. The component merges properties before generating classes, so your value wins.</p>
      <DocDemo :code="snippet">
        <ButtonCustom />
      </DocDemo>
      <p>For Dialog and Flyout, replace <code>[data-state="open"]</code> and <code>[data-state="closed"]</code> with <code>[data-open]</code> and <code>[data-closed]</code>. Use <code>&amp;[data-ending-style]</code> in Panda overrides for the exit animation. Flyout reports its placement with <code>data-side</code> and <code>data-align</code>.</p>
      <p>UI SDK writes calculated styles inline for Progress and Carousel. Use <code>[data-indeterminate]</code> or <code>[data-complete]</code> for the progress indicator. On slides, <code>[data-active]</code> marks the current page and <code>[data-in-view]</code> marks visible items. Put slide spacing on the root’s <code>content</code> CSS key.</p>
      <p>Every visual component accepts a typed CSS map. Use <code>root</code> for its outer element and <code>list</code> for the inner tablist. Dialog has separate <code>overlay</code> and <code>content</code> surfaces. Composed fields use <code>control</code> for the input and <code>group</code> for the inner Switch or Url group.</p>
      <p>Overrides replace matching recipe values across color modes, including equivalent keys such as bg and backgroundColor or px and paddingInline.</p>
    </template>
    <template #modes>
      <p>Light is the base. By default, dark styles apply when the system prefers dark or an element carries the dark class. A light class alone cannot override a dark system preference.</p>
      <p>For an explicit switch like this site’s, add this condition to your Panda config and regenerate. Both dark conditions now follow the dark class.</p>
      <DocCodeBlock
        label="panda.config.ts · inside defineConfig"
        :code="theme"
      />
      <p>Dialog, Flyout and Select normally render in place in the browser’s top layer. Their content inherits local styles and matches ancestor selectors. Use <code>&amp; &gt; :not([popover])</code> to exclude these panels from direct child layout rules. Set the class on <code>document.documentElement</code> before first paint so it also reaches the body portal fallback. Restore the saved choice or fall back to the system preference. Remove dark to return to light.</p>
      <p>When a semantic token cannot express a difference, put matching <code>_dark</code> and <code>_osDark</code> values inside the property with its base value.</p>
    </template>
    <template #typography>
      <p>Start at base and add wider values such as md and lg, as in the padding example. See the <NuxtLink to="/docs/tokens#breakpoints">breakpoint scale</NuxtLink>.</p>
      <p>The sans stack starts with Figtree. Run <code>bun add @fontsource-variable/figtree</code>, load the variable face and set <code>globalCss: { html: { fontFamily: 'sans' } }</code> in Panda.</p>
      <DocCodeBlock
        :code="fonts"
        label="global.css"
      />
    </template>
    <template #html>
      <p>All visible content props render trusted HTML. This includes labels, headings, descriptions, prices, features, options and validation messages. Your app must sanitize untrusted strings before passing them as content props. Use slots for reactive markup or Vue interpolation for escaped text, such as <code v-pre>&lt;WfButton&gt;{{ userText }}&lt;/WfButton&gt;</code>.</p>
      <p>Use plain text for aria-label, placeholders, tooltips, Loader status and Progress accessibility callbacks. Form values and URL protocols remain data. Each component’s API lists its content slots.</p>
    </template>
  </DocArticle>
</template>
