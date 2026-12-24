<script setup lang="ts">
import { css } from 'styled-system/css'
import type { ApiPart, ComposableReference, Props } from '~/api/types'

defineProps<{ parts: ApiPart[], shared?: Props, composables?: ComposableReference }>()
const heading = css({ fontSize: 'lg', fontWeight: 'bold', my: 'sm' })
</script>

<template>
  <p>A dash means the prop has no declared default. CSS keys address individual parts through the <NuxtLink to="/docs/theming#overrides">css prop</NuxtLink>.</p>
  <p>Visible content props render as <NuxtLink to="/docs/theming#html">trusted HTML</NuxtLink>. Your app must sanitize untrusted strings. Use slot interpolation for escaped text or slots for reactive markup. Attributes such as <code>aria-label</code> and placeholders take plain text.</p>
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
  <section
    v-for="entry in composables"
    :id="entry.name"
    :key="entry.name"
    :class="css({ 'mt': 'xl', 'overflowWrap': 'anywhere', '& dd': { fontSize: 'sm', mb: 'xs' } })"
  >
    <h3 :class="heading">
      <a :href="'#' + entry.name">{{ entry.signature }}</a>
    </h3>
    <p>{{ entry.description }}</p>
    <DocPropsTable
      v-if="Object.keys(entry.parameters).length"
      :title="entry.name + ' parameters'"
      :rows="entry.parameters"
      column="Parameter"
    />
    <h4 :class="css({ fontWeight: 'semibold', mb: 'sm' })">
      Return values
    </h4>
    <dl>
      <template
        v-for="(description, name) in entry.returns"
        :key="name"
      >
        <dt><code>{{ name }}</code></dt>
        <dd>{{ description }}</dd>
      </template>
    </dl>
  </section>
</template>
