<script setup lang="ts">
import type { NuxtError } from '#app'
import { css } from 'styled-system/css'

const props = defineProps<{ error: NuxtError }>()
const title = props.error.statusCode === 404 ? 'Page not found' : 'Unable to load this page'
useHead({ title })
</script>

<template>
  <DocTopbar />
  <main
    id="main"
    :class="css({ maxW: 'prose', mx: 'auto', p: '2xl', pt: '10xl', textAlign: 'center' })"
  >
    <WfBadgeRoot :label="String(error.statusCode)" />
    <h1 :class="css({ fontWeight: 'bold', fontSize: '3xl', my: 'lg' })">
      {{ title }}
    </h1>
    <WfButton
      label="Back to Webflare UI"
      href="/"
      color="primary"
    />
  </main>
</template>
