<script setup lang="ts">
import { css } from 'styled-system/css'
import type { ApiPart, Props } from '~/api/types'

defineProps<{ parts: ApiPart[], shared?: Props }>()
const heading = css({ fontSize: 'lg', fontWeight: 'bold', my: 'sm' })
</script>

<template>
  <p>A dash means the prop has no declared default. CSS keys address individual parts through the <NuxtLink to="/docs/theming#overrides">css prop</NuxtLink>.</p>
  <template v-if="shared">
    <h3
      id="shared"
      :class="heading"
    >
      Shared field props
    </h3>
    <p>Input, Textarea, Select, Checkbox, RadioGroup, Switch and Url accept these props in addition to the ones below. Their optional models can be undefined when omitted.</p>
    <DocPropsTable
      :rows="shared"
      title="FieldSharedProps"
    />
  </template>
  <section
    v-for="part in parts"
    :id="part.name"
    :key="part.name"
    :class="css({ 'mt': 'xl', 'overflowWrap': 'anywhere', '& h4': { fontWeight: 'semibold', mt: 'sm' }, '& dd': { fontSize: 'sm' } })"
  >
    <h3 :class="heading">
      <a :href="'#' + part.name">Wf{{ part.name }}</a>
    </h3>
    <p>{{ part.description }}</p>
    <DocPropsTable
      v-if="Object.keys(part.props).length"
      :title="part.name + ' props'"
      :rows="part.props"
    />
    <p v-else>
      No props.
    </p>
    <div
      v-for="(entries, kind) in { Events: part.events, Slots: part.slots }"
      :key="kind"
    >
      <h4>{{ kind }}</h4>
      <dl v-if="entries">
        <template
          v-for="(description, name) in entries"
          :key="name"
        >
          <dt><code>{{ name }}</code></dt>
          <dd>{{ description }}</dd>
        </template>
      </dl>
      <span v-else>None</span>
    </div>
    <h4>CSS keys</h4>
    <code>{{ part.css?.join(', ') || 'None' }}</code>
  </section>
</template>
