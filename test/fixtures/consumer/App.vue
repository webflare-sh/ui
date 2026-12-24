<script setup lang="ts">
import type { ChangeDetails } from '@ui-sdk/core'
import type { CarouselPageChangeReason } from '@ui-sdk/vue/carousel'
import { Button, Card, Carousel, Field, type ButtonCss } from '@webflare/ui'
import FieldInput from '@webflare/ui/vue/FieldInput'

const styles: ButtonCss = { root: { bg: 'primary', color: 'neutral.inverse' } }

function onPageChange(page: number, details: ChangeDetails<CarouselPageChangeReason>) {
  return [page, details.reason]
}
</script>

<template>
  <Card.Root>
    <Button label="Publish" :css="styles" />
    <!-- @vue-expect-error A number is not a valid slot override. -->
    <Button :css="{ root: 42 }" />
    <Field.Input label="Name" name="name" />
    <FieldInput label="Email" name="email" />
    <Carousel.Root @page-change="onPageChange">
      <Carousel.Item>First</Carousel.Item>
    </Carousel.Root>
  </Card.Root>
</template>
