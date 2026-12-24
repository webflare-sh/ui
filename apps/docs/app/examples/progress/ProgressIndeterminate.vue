<template>
  <WfProgressRoot
    show-value
    :get-value-label="() => 'Checking files'"
  >
    <template #value>
      Checking files…
    </template>
  </WfProgressRoot>
</template>
