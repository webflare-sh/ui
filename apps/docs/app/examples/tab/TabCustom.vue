<script setup lang="ts">
import { shallowRef } from 'vue'
import { css } from 'styled-system/css'

const view = shallowRef('mail')
</script>

<template>
  <WfTabRoot
    v-model="view"
    orientation="vertical"
    :loop="false"
    :css="{ list: css.raw({ flexDirection: 'column', borderRadius: 'lg', alignItems: 'stretch' }) }"
  >
    <WfTabItem
      value="mail"
      label="Inbox"
    >
      <template #icon>
        <span
          class="icon icon-envelope-simple-bold"
          aria-hidden="true"
        />
      </template>
      <span id="mail-label">Inbox (3)</span>
    </WfTabItem>
    <WfTabItem
      value="settings"
      label="Settings"
      icon="wrench-bold"
    >
      <span id="settings-label">Settings</span>
    </WfTabItem>
  </WfTabRoot>
  <div
    role="tabpanel"
    aria-labelledby="mail-label"
    tabindex="0"
    :hidden="view !== 'mail'"
  >
    Three unread messages
  </div>
  <div
    role="tabpanel"
    aria-labelledby="settings-label"
    tabindex="0"
    :hidden="view !== 'settings'"
  >
    <WfSwitchRoot label="Email notifications" />
  </div>
</template>
