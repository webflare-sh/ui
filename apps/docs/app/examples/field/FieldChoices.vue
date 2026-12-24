<script setup lang="ts">
import { shallowRef } from 'vue'
import { css } from 'styled-system/css'
import type { FieldOption } from '@webflare/ui'

const topic = shallowRef('')
const contact = shallowRef('email')
const terms = shallowRef(false)
const updates = shallowRef(true)
const topics: FieldOption[] = [
  { label: 'Sales', value: 'sales' },
  { label: 'Support', value: 'support' },
  { label: 'Partnership', value: 'partner', disabled: true },
]
</script>

<template>
  <div :class="css({ display: 'grid', gap: 'lg', width: '320px' })">
    <WfFieldSelect
      v-model="topic"
      label="Topic"
      placeholder="Choose a topic"
      :options="topics"
    />
    <fieldset>
      <legend>Preferred contact</legend>
      <WfFieldRadioGroup
        v-model="contact"
        name="contact"
        :options="[{ label: 'Email', value: 'email' }, { label: 'Phone', value: 'phone' }]"
      />
    </fieldset>
    <WfFieldCheckbox
      v-model="terms"
      label="I accept the terms"
      required
    />
    <WfFieldSwitch
      v-model="updates"
      label="Send updates"
      message="Receive a weekly digest."
    />
  </div>
</template>
