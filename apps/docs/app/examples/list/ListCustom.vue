<template>
  <WfListRoot state="success">
    <WfListItem :icon="true">
      Draft complete
    </WfListItem>
    <WfListItem
      icon="envelope-simple-bold"
      state="info"
    >
      Review requested
    </WfListItem>
    <WfListItem>
      <template #marker>
        <WfBadgeRoot
          size="sm"
          label="Next"
        />
      </template>
      Publish changes
    </WfListItem>
  </WfListRoot>
</template>
