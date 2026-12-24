<template>
  <div>
    <div>basic</div>
    <WfCardRoot>
      <WfButton label="Publish" />
      <WfButton
        label="Docs"
        href="/docs"
        disabled
      />
    </WfCardRoot>
    <WfDialogRoot
      :open="true"
      title="Review draft"
    />
    <WfFlyoutRoot label="Options">
      Details
    </WfFlyoutRoot>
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
