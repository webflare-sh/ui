<script setup lang="ts">
import { css } from 'styled-system/css'
</script>

<template>
  <WfCardRoot>
    <template #header>
      <WfCardHeader
        title="Getting started"
        subtitle="Setup checklist"
      >
        <template #icon>
          <span
            class="icon icon-package-bold"
            aria-hidden="true"
          />
        </template>
      </WfCardHeader>
    </template>
    <WfCardBody>
      <WfListRoot
        state="success"
        :items="[{ content: 'Install the package' }, { content: 'Configure Panda CSS' }]"
      />
    </WfCardBody>
    <template #footer>
      <div :class="css({ px: 'xl', pb: 'xl' })">
        <WfButton
          label="Read the guide"
          href="/docs/installation"
        />
      </div>
    </template>
  </WfCardRoot>
</template>
