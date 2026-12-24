<template>
  <div>
    <div>basic</div>
    <WfCardRoot>
      <WfButton label="Publish" />
      <WfButton
        label="Docs"
        to="/docs"
        disabled
      />
    </WfCardRoot>
    <WfFieldSelect
      id="topic"
      label="Topic"
      name="topic"
      model-value="help"
      :options="[{ label: 'Support', value: 'help' }]"
    />
  </div>
</template>

<script setup>
</script>
