<template>
  <span>Checking files…</span>
  <WfProgressRoot
    :model-value="null"
    :get-value-label="() => 'Checking files'"
  />
</template>
