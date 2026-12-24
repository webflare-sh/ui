<script setup lang="ts">
import { css } from 'styled-system/css'

const trigger = css.raw({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 'xs',
  p: 'sm',
  bg: 'accent-subtle',
  borderRadius: 'md',
})
</script>

<template>
  <div :class="css({ display: 'flex', width: '100%', justifyContent: 'space-between' })">
    <WfFlyoutRoot
      label="Guides"
      :css="{ trigger }"
    >
      <WfButton
        label="Installation"
        to="/docs/installation"
      />
    </WfFlyoutRoot>
    <WfFlyoutRoot
      label="Resources"
      direction="right"
      :css="{ trigger }"
    >
      <template #trigger-icon="{ open }">
        <span
          class="icon"
          :class="open ? 'icon-caret-up' : 'icon-caret-down'"
          aria-hidden="true"
        />
      </template>
      <template #dropdown>
        <WfFlyoutDropdown
          aria-label="Resources"
          :css="{ root: css.raw({ width: '180px' }) }"
        >
          <WfCardRoot>
            <WfCardBody>
              <WfButton
                label="Tokens"
                to="/docs/tokens"
              />
            </WfCardBody>
          </WfCardRoot>
        </WfFlyoutDropdown>
      </template>
    </WfFlyoutRoot>
  </div>
</template>
