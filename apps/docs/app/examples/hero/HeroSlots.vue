<script setup lang="ts">
import { css } from 'styled-system/css'
</script>

<template>
  <WfCardRoot>
    <WfCardBody>
      <WfHeroLead gap="sm">
        <template #prepend>
          <WfBadgeRoot
            label="Guide"
            color="primary"
          />
        </template>
        <template #headline>
          <h3 :class="css({ fontWeight: 'bold', fontSize: 'xl' })">
            Choose a theme
          </h3>
        </template>
        <template #description>
          <p>Use semantic colors in light and dark mode.</p>
        </template>
        <template #actions>
          <div :class="css({ display: 'flex', flexWrap: 'wrap', gap: 'xs' })">
            <WfButton
              label="Theming"
              to="/docs/theming"
              color="primary"
            />
            <WfButton
              label="Examples"
              to="/components"
            />
          </div>
        </template>
      </WfHeroLead>
    </WfCardBody>
  </WfCardRoot>
</template>
