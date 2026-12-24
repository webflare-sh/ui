<script setup lang="ts">
defineOptions({ name: 'ModulePlayground' })

const count = shallowRef(0)
</script>

<template>
  <main>
    <h1>Webflare UI Nuxt playground</h1>
    <WfCardRoot>
      <WfCardBody>
        <WfBadgeRoot :label="`Count: ${count}`" />
        <WfButton
          label="Increment"
          color="primary"
          @click="count++"
        />
      </WfCardBody>
    </WfCardRoot>
  </main>
</template>
